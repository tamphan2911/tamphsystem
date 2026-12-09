from pathlib import Path
import argparse

from pyspark.sql import DataFrame, SparkSession, functions as F


def read_shipments(spark: SparkSession, path: Path) -> DataFrame:
    return spark.read.option("header", True).option("mode", "FAILFAST").schema(
        "shipment_id STRING, hub STRING, service STRING, "
        "promised_hours INT, elapsed_hours INT"
    ).csv(path.resolve().as_uri())


def summarize_shipments(shipments: DataFrame) -> DataFrame:
    invalid = shipments.where(
        F.col("shipment_id").isNull()
        | F.col("hub").isNull()
        | F.col("promised_hours").isNull()
        | (F.col("promised_hours") <= 0)
        | (F.col("elapsed_hours") < 0)
    )
    if invalid.limit(1).count():
        raise ValueError("Shipment ID, hub, or hours are invalid")
    if shipments.groupBy("shipment_id").count().where("count > 1").limit(1).count():
        raise ValueError("Shipment IDs must be present and unique")

    return (
        shipments.groupBy("hub")
        .agg(
            F.count("*").alias("shipments"),
            F.count("elapsed_hours").alias("observed"),
            F.sum(
                F.when(F.col("elapsed_hours") <= F.col("promised_hours"), 1).otherwise(0)
            ).alias("on_time"),
        )
        .withColumn("not_observed", F.col("shipments") - F.col("observed"))
        .withColumn(
            "on_time_rate",
            F.when(F.col("observed") > 0, F.col("on_time") / F.col("observed")),
        )
        .orderBy("hub")
    )


def local_spark() -> SparkSession:
    return (
        SparkSession.builder.master("local[2]")
        .appName("Learn shipment audit")
        .config("spark.sql.shuffle.partitions", "4")
        .config("spark.ui.enabled", "false")
        .getOrCreate()
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("csv", type=Path)
    args = parser.parse_args()
    spark = local_spark()
    try:
        summarize_shipments(read_shipments(spark, args.csv)).show()
    finally:
        spark.stop()
