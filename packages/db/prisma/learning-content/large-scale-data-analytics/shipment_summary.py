from pathlib import Path
import argparse

import pandas as pd


def summarize_shipments(path: Path) -> pd.DataFrame:
    shipments = pd.read_csv(
        path,
        dtype={
            "shipment_id": "string",
            "hub": "string",
            "service": "string",
            "promised_hours": "Int64",
            "elapsed_hours": "Int64",
        },
    )
    if shipments["shipment_id"].isna().any() or shipments["shipment_id"].duplicated().any():
        raise ValueError("Shipment IDs must be present and unique")
    if shipments["hub"].isna().any():
        raise ValueError("Hub must be present")
    if shipments["promised_hours"].isna().any() or (shipments["promised_hours"] <= 0).any():
        raise ValueError("Promised hours must be positive")
    if (shipments["elapsed_hours"] < 0).any():
        raise ValueError("Elapsed hours cannot be negative")

    shipments["within_promise"] = shipments["elapsed_hours"] <= shipments["promised_hours"]
    result = shipments.groupby("hub", sort=True).agg(
        shipments=("shipment_id", "size"),
        observed=("elapsed_hours", "count"),
        on_time=("within_promise", "sum"),
    )
    result["not_observed"] = result["shipments"] - result["observed"]
    result["on_time_rate"] = result["on_time"] / result["observed"].replace(0, pd.NA)
    return result[["shipments", "observed", "on_time", "not_observed", "on_time_rate"]]


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("csv", type=Path)
    arguments = parser.parse_args()
    print(summarize_shipments(arguments.csv).to_csv(na_rep="NA", float_format="%.4f"), end="")
