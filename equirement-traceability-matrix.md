# 🧭 Requirement Traceability Matrix (RTM)

Dokumen penghubung antara **Business Requirement**, **User Story & Acceptance Criteria**, **Data / SQL / Python Artifact**, dan **Skenario Pengujian (SIT / UAT)** agar setiap fitur yang dibangun punya jejak kebutuhan dan validasi yang jelas.

---

## Ringkasan Matriks Penelusuran

| Req ID | Business Requirement | User Story / AC Ref | Data & Logic Artifact | Verification / Test Focus | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **REQ-01** | Sinkronisasi transaksi POS (QRIS & Cash) ke pencatatan omzet dan stok bahan baku cabang | `ba-pm/user-story-templates.md` (#1) | `analytics/sample_sales.csv`, `sql/branch_sales_and_shrinkage.sql` | Validasi total `revenue_idr` & `qty_sold` per `branch` dan `channel` | Draft / Ready |
| **REQ-02** | Deteksi dini susut bahan baku (*stock shrinkage* < -5%) dibanding ekspektasi stok harian | `ba-pm/user-story-templates.md` (#1 & #3) | `analytics/sales_variance_analysis.py`, `sql/branch_sales_and_shrinkage.sql` | Cek `variance_pct` dan flag `HIGH RISK (< -5%)` vs `NORMAL` | Draft / Ready |
| **REQ-03** | Atribusi link Shopee Affiliate (`sub_id`) dan perbandingan performa kanal affiliate vs POS outlet | `ba-pm/user-story-templates.md` (#2) | `sql/branch_sales_and_shrinkage.sql` (`Shopee Affiliate` vs `Outlet POS`) | Verifikasi pengelompokan channel & rata-rata revenue per record | Draft / Ready |
| **REQ-04** | Tampilan dashboard interaktif untuk memantau metrik BA, PM, dan analitik secara terpusat | `index.html`, `app.js`, `style.css` | `index.html`, `app.js`, `style.css` | Cek navigasi modul, keterbacaan UI, dan responsivitas layout | MVP Active |

---

## Catatan Pengujian Singkat (SIT & UAT Focus)

* **Data & Edge Case:** Pastikan pembagian stok atau kalkulasi persentase aman saat nilai stok ekspektasi bernilai `0` (`NULLIF` pada SQL dan pengecekan pembagian di Python).
* **Konsistensi Metrik:** Bandingkan hasil agregasi omzet per channel dan status *shrinkage* antara `analytics/sales_variance_analysis.py` dan `sql/branch_sales_and_shrinkage.sql` agar definisi angkanya seragam.
* **Kesiapan Rilis:** Tandai status requirement menjadi **Verified** setelah skenario utama lulus uji data sampel dan alur tampilan.