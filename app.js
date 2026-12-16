// === Branch Sales & Stock Shrinkage Summary (Syncs with analytics/sample_sales.csv) ===
const SAMPLE_SALES_RECORDS = [
  { date: "2026-12-01", branch: "Branch 1", channel: "POS QRIS", item_name: "Sate Ayam (10 pcs)", qty_sold: 85, revenue_idr: 2125000, expected_stock_kg: 12.0, actual_stock_kg: 11.6 },
  { date: "2026-12-01", branch: "Branch 1", channel: "POS Cash", item_name: "Es Teh Manis", qty_sold: 110, revenue_idr: 660000, expected_stock_kg: 20.0, actual_stock_kg: 19.8 },
  { date: "2026-12-02", branch: "Branch 2", channel: "POS QRIS", item_name: "Sate Kambing (10 pcs)", qty_sold: 52, revenue_idr: 1820000, expected_stock_kg: 9.5, actual_stock_kg: 8.7 },
  { date: "2026-12-02", branch: "Branch 2", channel: "Shopee Affiliate", item_name: "Paket Bundle Sambal", qty_sold: 34, revenue_idr: 1360000, expected_stock_kg: 5.0, actual_stock_kg: 5.0 },
  { date: "2026-12-03", branch: "Branch 3", channel: "POS QRIS", item_name: "Sate Ayam (10 pcs)", qty_sold: 94, revenue_idr: 2350000, expected_stock_kg: 13.0, actual_stock_kg: 12.9 },
  { date: "2026-12-03", branch: "Branch 3", channel: "POS Cash", item_name: "Lontong", qty_sold: 78, revenue_idr: 390000, expected_stock_kg: 15.0, actual_stock_kg: 14.7 },
  { date: "2026-12-04", branch: "Branch 4", channel: "Shopee Affiliate", item_name: "Paket Bundle Sambal", qty_sold: 41, revenue_idr: 1640000, expected_stock_kg: 6.0, actual_stock_kg: 5.9 },
  { date: "2026-12-04", branch: "Branch 4", channel: "POS QRIS", item_name: "Sate Taichan (10 pcs)", qty_sold: 67, revenue_idr: 1675000, expected_stock_kg: 10.0, actual_stock_kg: 9.2 }
];

function formatIDR(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);
}

function computeSalesInsights(records) {
  const byChannel = {};
  const shrinkageAlerts = [];

  for (const row of records) {
    byChannel[row.channel] = (byChannel[row.channel] || 0) + row.revenue_idr;

    const variancePct =
      row.expected_stock_kg > 0
        ? ((row.actual_stock_kg - row.expected_stock_kg) / row.expected_stock_kg) * 100
        : 0;

    if (variancePct < -5.0) {
      shrinkageAlerts.push({
        branch: row.branch,
        item_name: row.item_name,
        variance_pct: variancePct.toFixed(2)
      });
    }
  }

  return { byChannel, shrinkageAlerts };
}

function renderBranchAnalyticsPanel() {
  const container = document.getElementById("branch-analytics-panel");
  if (!container) return;

  const { byChannel, shrinkageAlerts } = computeSalesInsights(SAMPLE_SALES_RECORDS);
  const totalRevenue = Object.values(byChannel).reduce((sum, val) => sum + val, 0);

  const channelItems = Object.entries(byChannel)
    .sort((a, b) => b[1] - a[1])
    .map(
      ([channel, rev]) =>
        `<li class="flex justify-between py-1 border-b border-slate-700/50 text-sm">
          <span>${channel}</span>
          <span class="font-semibold">${formatIDR(rev)}</span>
        </li>`
    )
    .join("");

  const alertItems =
    shrinkageAlerts.length > 0
      ? shrinkageAlerts
          .map(
            (a) =>
              `<li class="text-xs text-amber-300 py-1">
                <strong>${a.branch}</strong> — ${a.item_name}: <span>${a.variance_pct}%</span> (HIGH RISK &lt; -5%)
              </li>`
          )
          .join("")
      : `<li class="text-xs text-emerald-300 py-1">Tidak ada item dengan risiko shrinkage tinggi.</li>`;

  container.innerHTML = `
    <div class="rounded-xl border border-slate-700 bg-slate-900/80 p-5 text-slate-100 mt-6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 class="text-base font-bold">Multi-Branch &amp; Channel Analytics (Sample Dataset)</h3>
        <span class="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
          Total Omzet: ${formatIDR(totalRevenue)}
        </span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p class="text-xs uppercase tracking-wider text-slate-400 mb-2">Omzet per Channel</p>
          <ul>${channelItems}</ul>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wider text-slate-400 mb-2">Stock Shrinkage Alerts (&lt; -5%)</p>
          <ul>${alertItems}</ul>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", renderBranchAnalyticsPanel);
