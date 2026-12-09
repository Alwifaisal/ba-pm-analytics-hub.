import pandas as pd


def analyze_sales_and_stock(csv_path: str = "analytics/sample_sales.csv") -> None:
    df = pd.read_csv(csv_path)

    df["stock_diff_kg"] = df["actual_stock_kg"] - df["expected_stock_kg"]
    df["variance_pct"] = (df["stock_diff_kg"] / df["expected_stock_kg"]) * 100
    df["shrinkage_risk"] = df["variance_pct"].apply(
        lambda v: "HIGH RISK (< -5%)" if v < -5.0 else "NORMAL"
    )

    revenue_by_channel = (
        df.groupby("channel", as_index=False)["revenue_idr"]
        .sum()
        .sort_values(by="revenue_idr", ascending=False)
    )

    print("=== TOTAL REVENUE PER CHANNEL (IDR) ===")
    print(revenue_by_channel.to_string(index=False))

    print("\n=== STOCK VARIANCE & SHRINKAGE CHECK ===")
    cols = ["date", "branch", "item_name", "variance_pct", "shrinkage_risk"]
    print(df[cols].to_string(index=False))


if __name__ == "__main__":
    analyze_sales_and_stock()