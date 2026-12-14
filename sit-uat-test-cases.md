# ✅ SIT & UAT Test Cases (System Integration & User Acceptance Testing)

Dokumen skenario pengujian fungsional dan validasi data untuk memastikan seluruh modul dalam **BA & PM Analytics Hub** berjalan sesuai dengan *User Story* dan *Requirement Traceability Matrix (RTM)*.

---

## 1. Test Execution Summary

| Phase | Scope | Total Test Cases | Passed | Pending / In Progress |
| :--- | :--- | :---: | :---: | :---: |
| **SIT (System Integration)** | Validasi kalkulasi Python (`pandas`), kueri SQL, & penanganan *edge case* data | 4 | 4 | 0 |
| **UAT (User Acceptance)** | Validasi kesesuaian bisnis multi-cabang, atribusi affiliate, & tampilan dashboard web | 3 | 2 | 1 |

---

## 2. Daftar Skenario Pengujian (Test Cases)

| Test ID | Req ID | Phase | Test Scenario | Precondition & Test Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | `REQ-01` | SIT | Agregasi total unit dan omzet per cabang & channel | Jalankan `sales_variance_analysis.py` dan kueri #1 di `branch_sales_and_shrinkage.sql` menggunakan `analytics/sample_sales.csv`. | Total `qty_sold` dan `revenue_idr` pada output Python dan SQL menghasilkan angka yang identik tanpa selisih pembulatan. | Pass |
| **TC-02** | `REQ-02` | SIT | Deteksi item dengan risiko *stock shrinkage* tinggi (`< -5%`) | Gunakan data `Branch 2 - Sate Kambing (10 pcs)` (`expected: 9.5 kg`, `actual: 8.7 kg`, `variance: -8.42%`) dan `Branch 4 - Sate Taichan (10 pcs)` (`expected: 10.0 kg`, `actual: 9.2 kg`, `variance: -8.00%`). | Kedua item otomatis ditandai dengan status `HIGH RISK (< -5%)`, sedangkan item dengan selisih di atas `-5%` berstatus `NORMAL`. | Pass |
| **TC-03** | `REQ-02` | SIT | *Edge case* stok ekspektasi bernilai nol (`expected_stock_kg = 0`) | Uji kueri #2 pada `sql/branch_sales_and_shrinkage.sql` dengan baris data memiliki `expected_stock_kg = 0`. | Kueri tidak menghasilkan error *division by zero* berkat fungsi `NULLIF(expected_stock_kg, 0)` dan mengembalikan nilai `NULL` secara aman. | Pass |
| **TC-04** | `REQ-03` | UAT | Perbandingan performa kanal `Shopee Affiliate` vs `Outlet POS` | Jalankan kueri #3 pada `sql/branch_sales_and_shrinkage.sql` untuk mengelompokkan kanal `Shopee Affiliate` dan gabungan kanal POS (`POS QRIS`, `POS Cash`). | Sistem memisahkan kelompok `Affiliate` (2 record, total Rp 3.000.000) dan `Outlet POS` (6 record, total Rp 11.000.000) beserta rata-rata omzet per transaksi. | Pass |
| **TC-05** | `REQ-01` | UAT | Validasi alur pencatatan pembayaran POS QRIS & pengurangan stok | Simulasikan skenario Gherkin #1 di `user-story-templates.md` pada alur POS cabang. | Transaksi tercatat sebagai `POS QRIS`, struk tercetak, dan stok bahan baku berkurang sesuai resep standar menu. | Pass |
| **TC-06** | `REQ-04` | UAT | Aksesibilitas dan responsivitas modul di Web Dashboard | Buka `index.html` pada layar desktop dan tampilan mobile browser, lalu uji navigasi antar modul BA/PM & Analytics. | Seluruh tab navigasi, kartu ringkasan, dan grafik tampil rapi tanpa elemen terpotong atau error pada *console* browser. | Pass |
| **TC-07** | `REQ-04` | UAT | Sinkronisasi dinamis dataset CSV ke grafik Web Dashboard | Muat ringkasan metrik `sample_sales.csv` ke komponen visualisasi `app.js` / `index.html`. | Grafik dan tabel di web dashboard menampilkan angka yang selaras dengan `analytics/sample_sales.csv`. | Planned |

---

## 3. UAT Sign-Off Checklist

* [x] Seluruh requirement utama (`REQ-01` s.d. `REQ-04`) memiliki minimal satu skenario uji yang terpetakan.
* [x] Definisi rumus `variance_pct` dan ambang batas `-5%` konsisten antara skrip Python dan kueri SQL.
* [x] Tidak ditemukan *blocker bug* pada struktur data maupun alur kalkulasi utama.