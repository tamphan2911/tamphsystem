import { startSpark } from "./joins";

export const reportCode = `import hashlib
import json
import platform

${startSpark("Shipment report with provenance")}

def require_unique(df, keys, label):
    absent = F.lit(False)
    for key in keys:
        absent = absent | F.col(key).isNull()
    if df.where(absent).limit(1).count() or (
        df.groupBy(*keys).count().where(F.col("count") > 1).limit(1).count()
    ):
        raise ValueError(f"{label} has an absent or repeated key")

inputs = ("shipments.csv", "shipment-scans.jsonl", "routes.csv")
try:
    output = Path("report-output")
    manifest = read_csv(
        inputs[0],
        "shipment_id STRING, hub STRING, service STRING, promised_hours INT, elapsed_hours INT",
    ).drop("elapsed_hours")
    scans = (
        spark.read.option("mode", "FAILFAST")
        .schema("shipment_id STRING, hub STRING, scan STRUCT<status: STRING, hours: INT>")
        .json(Path(inputs[1]).resolve().as_uri())
        .select("shipment_id", F.col("hub").alias("scan_hub"), "scan.status", "scan.hours")
    )
    routes = read_csv(inputs[2], "hub STRING, service STRING, route_km INT")
    require_unique(manifest, ["shipment_id"], "manifest")
    require_unique(scans, ["shipment_id"], "scans")
    require_unique(routes, ["hub", "service"], "routes")

    classified = scans.withColumn(
        "scan_state",
        F.when(
            F.col("scan_hub").isNull() | F.col("status").isNull()
            | ~F.col("status").isin("delivered", "in_transit"), "invalid"
        ).when(F.col("hours") < 0, "invalid")
        .when((F.col("status") == "delivered") & F.col("hours").isNull(), "invalid")
        .when(F.col("status") == "in_transit", "pending")
        .otherwise("delivered"),
    )
    classified.createOrReplaceTempView("scans")
    manifest.createOrReplaceTempView("manifest")
    routes.createOrReplaceTempView("routes")
    counts = spark.sql("""
        WITH joined AS (
            SELECT m.hub, m.promised_hours, s.hours,
                   CASE
                       WHEN s.shipment_id IS NULL THEN 'no_scan'
                       WHEN s.scan_state = 'invalid' THEN 'invalid'
                       WHEN s.scan_hub <> m.hub THEN 'conflict'
                       ELSE s.scan_state
                   END AS state,
                   r.hub IS NOT NULL AS route_found
            FROM manifest m
            LEFT JOIN scans s ON m.shipment_id = s.shipment_id
            LEFT JOIN routes r ON m.hub = r.hub AND m.service = r.service
        )
        SELECT hub, COUNT(*) AS orders,
               SUM(CASE WHEN state = 'delivered' THEN 1 ELSE 0 END) AS measured,
               SUM(CASE WHEN state = 'delivered' AND hours <= promised_hours THEN 1 ELSE 0 END) AS on_time,
               SUM(CASE WHEN state = 'pending' THEN 1 ELSE 0 END) AS pending,
               SUM(CASE WHEN state = 'no_scan' THEN 1 ELSE 0 END) AS no_scan,
               SUM(CASE WHEN state = 'invalid' THEN 1 ELSE 0 END) AS invalid,
               SUM(CASE WHEN state = 'conflict' THEN 1 ELSE 0 END) AS conflict,
               SUM(CASE WHEN NOT route_found THEN 1 ELSE 0 END) AS no_route
        FROM joined GROUP BY hub ORDER BY hub
    """).collect()
    assert sum(row.orders for row in counts) == manifest.count()
    assert all(
        row.orders == row.measured + row.pending + row.no_scan + row.invalid + row.conflict
        and 0 <= row.on_time <= row.measured
        for row in counts
    )
    outside = classified.join(manifest, "shipment_id", "left_anti")
    orphan_counts = dict(
        sorted((row.scan_state, row["count"]) for row in outside.groupBy("scan_state").count().collect())
    )
    log = {
        "python": platform.python_version(),
        "spark": spark.version,
        "inputs": {name: hashlib.sha256(Path(name).read_bytes()).hexdigest() for name in inputs},
        "scan_only": orphan_counts,
    }
    # A new run never appends into an existing output.
    output.mkdir()
    columns = ("hub", "orders", "measured", "on_time", "pending", "no_scan", "invalid", "conflict", "no_route")
    body = [",".join(columns)] + [",".join(str(row[name]) for name in columns) for row in counts]
    (output / "by-hub.csv").write_bytes(("\\n".join(body) + "\\n").encode("utf-8"))
    (output / "run.json").write_text(json.dumps(log, sort_keys=True, indent=2) + "\\n", encoding="utf-8")
    print("\\n".join(body))
    print(f"scan_only:{sum(orphan_counts.values())}")
finally:
    spark.stop()`;

export const reportOutput = [
  "hub,orders,measured,on_time,pending,no_scan,invalid,conflict,no_route",
  "NORTH,4,3,2,1,0,0,0,0",
  "SOUTH,4,3,2,1,0,0,0,2",
  "scan_only:2",
].join("\n");
