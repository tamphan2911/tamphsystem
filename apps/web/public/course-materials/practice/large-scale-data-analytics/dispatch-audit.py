import argparse
import hashlib
import json
import platform
import random
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

REQUIRED = (
    "shipment_id", "week", "hub", "shift", "service",
    "promised_hours", "elapsed_hours",
)


def load_manifest(path):
    rows = pd.read_csv(path, dtype={
        "shipment_id": "string", "hub": "string", "shift": "string",
        "service": "string", "week": "Int64", "promised_hours": "Int64",
        "elapsed_hours": "Int64",
    })
    if tuple(rows.columns) != REQUIRED:
        raise ValueError("unexpected manifest columns")
    if rows.empty or rows[list(REQUIRED[:-1])].isna().any().any():
        raise ValueError("the manifest is empty or a required value is missing")
    if rows.shipment_id.duplicated().any():
        raise ValueError("shipment IDs must be unique")
    if not rows["shift"].isin(["day", "night"]).all():
        raise ValueError("unrecognized shift")
    if (rows.week < 1).any() or (rows.promised_hours <= 0).any():
        raise ValueError("invalid week or promise")
    if (rows.elapsed_hours.dropna() < 0).any():
        raise ValueError("negative elapsed duration")
    return rows


def summarize(rows):
    prepared = rows.assign(
        measured=rows.elapsed_hours.notna(),
        on_time=rows.elapsed_hours.le(rows.promised_hours).fillna(False),
    )
    result = prepared.groupby(["hub", "week", "shift"], sort=True).agg(
        orders=("shipment_id", "size"),
        measured=("measured", "sum"),
        on_time=("on_time", "sum"),
    ).reset_index()
    result["coverage"] = result.measured / result.orders
    result["observed_on_time"] = result.on_time / result.measured.where(result.measured.ne(0))
    return result


def draw_followup(rows, hub, week, shift, seed=22):
    scope = rows.loc[(rows.hub == hub) & (rows.week == week) & (rows["shift"] == shift)]
    if scope.empty:
        raise ValueError("follow-up stratum has no manifest shipments")
    rng = random.Random(seed)
    parts = []
    for observed in (False, True):
        ids = sorted(scope.loc[scope.elapsed_hours.notna().eq(observed), "shipment_id"])
        n = min(len(ids), 2)
        for ident in rng.sample(ids, n):
            parts.append((ident, "measured" if observed else "missing", len(ids), n))
    result = pd.DataFrame(parts, columns=["shipment_id", "stratum", "population", "sample_size"])
    return result.sort_values(["stratum", "shipment_id"]).reset_index(drop=True)


def chart(summary, hub, path):
    focus = summary.loc[summary.hub.eq(hub)]
    if focus.empty:
        raise ValueError("selected hub has no manifest shipments")
    weeks = list(range(int(focus.week.min()), int(focus.week.max()) + 1))
    figure, axes = plt.subplots(1, 2, figsize=(9, 3.5), layout="constrained", sharey=True)
    for axis, field, title in zip(
        axes,
        ("coverage", "observed_on_time"),
        ("Measured / all dispatches", "On time / measured"),
    ):
        for shift, color, marker in (("day", "#007780", "o"), ("night", "#ac5e00", "s")):
            rows = focus.loc[focus["shift"].eq(shift)].set_index("week").reindex(weeks)
            axis.plot(weeks, rows[field].astype(float), label=shift, color=color, marker=marker)
        axis.set(title=title, xlabel="Week", xticks=weeks, ylim=(-0.05, 1.05))
        axis.grid(axis="y", alpha=0.25)
    axes[0].set_ylabel("Fraction")
    axes[1].legend(title="Dispatch shift", loc="lower left")
    figure.suptitle(f"{hub}: scan coverage and measured performance")
    figure.savefig(path, dpi=140)
    plt.close(figure)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--hub", default="DELTA")
    parser.add_argument("--week", type=int, default=3)
    parser.add_argument("--shift", choices=["day", "night"], default="night")
    parser.add_argument("--seed", type=int, default=22)
    args = parser.parse_args()
    rows = load_manifest(args.input)
    summary = summarize(rows)
    followup = draw_followup(rows, args.hub, args.week, args.shift, args.seed)
    args.output.mkdir()
    summary.to_csv(args.output / "summary.csv", index=False, na_rep="NA", lineterminator="\n")
    followup.to_csv(args.output / "followup.csv", index=False, lineterminator="\n")
    chart(summary, args.hub, args.output / "diagnostic.png")
    audit = {
        "input": args.input.name,
        "sha256": hashlib.sha256(args.input.read_bytes()).hexdigest(),
        "python": platform.python_version(),
        "pandas": pd.__version__,
        "matplotlib": matplotlib.__version__,
        "scope": [args.hub, args.week, args.shift],
        "seed": args.seed,
    }
    (args.output / "run.json").write_text(json.dumps(audit, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    focus = summary.loc[(summary.hub == args.hub) & (summary.week == args.week) & (summary["shift"] == args.shift)].iloc[0]
    print(f"report:{len(rows)} shipments,{len(summary)} groups")
    print(f"{args.hub},{args.week},{args.shift}:{focus.measured}/{focus.orders} coverage; {focus.on_time}/{focus.measured} on time among measured"
          if focus.measured else f"{args.hub},{args.week},{args.shift}:0/{focus.orders} coverage; NA on time among measured")
    print(f"followup:{len(followup)} shipments")


if __name__ == "__main__":
    main()
