-- 1. Rekap omzet dan jumlah kuantitas terjual per channel & cabang
SELECT
    branch,
    channel,
    COUNT(*) AS total_transactions,
    SUM(qty_sold) AS total_qty_sold,
    SUM(revenue_idr) AS total_revenue_idr
FROM sample_sales
GROUP BY branch, channel
ORDER BY total_revenue_idr DESC;

-- 2. Deteksi risiko susut bahan baku (stock shrinkage > 5%)
SELECT
    date,
    branch,
    item_name,
    expected_stock_kg,
    actual_stock_kg,
    ROUND(actual_stock_kg - expected_stock_kg, 2) AS stock_diff_kg,
    ROUND(((actual_stock_kg - expected_stock_kg) / NULLIF(expected_stock_kg, 0)) * 100, 2) AS variance_pct,
    CASE
        WHEN ((actual_stock_kg - expected_stock_kg) / NULLIF(expected_stock_kg, 0)) * 100 < -5.0
            THEN 'HIGH RISK (< -5%)'
        ELSE 'NORMAL'
    END AS shrinkage_status
FROM sample_sales
ORDER BY variance_pct ASC;

-- 3. Performa kanal Shopee Affiliate dibanding kanal POS
SELECT
    CASE
        WHEN channel = 'Shopee Affiliate' THEN 'Affiliate'
        ELSE 'Outlet POS'
    END AS sales_group,
    COUNT(*) AS record_count,
    SUM(qty_sold) AS total_units,
    SUM(revenue_idr) AS gross_revenue_idr,
    ROUND(AVG(revenue_idr), 0) AS avg_revenue_per_record_idr
FROM sample_sales
GROUP BY
    CASE
        WHEN channel = 'Shopee Affiliate' THEN 'Affiliate'
        ELSE 'Outlet POS'
    END
ORDER BY gross_revenue_idr DESC;