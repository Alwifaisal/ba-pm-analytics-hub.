# 📊 BA & PM Analytics Hub

Portofolio interaktif dan repositori kerja yang menggabungkan dokumentasi **IT Business Analysis**, **Product Management**, **SQL Analytics**, dan **Python Data Analysis** dalam satu alur proyek yang terhubung (*end-to-end traceability*).

---

## 🗂️ Struktur Repositori

```text
ba-pm-analytics-hub/
├── index.html                                  # Web dashboard interaktif (BA, PM, & Analytics)
├── style.css                                   # Custom styling tambahan untuk UI dashboard
├── app.js                                      # State management & interaktivitas komponen web
├── ba-pm/
│   ├── user-story-templates.md                 # User Story & Gherkin Acceptance Criteria (POS, Affiliate, Data)
│   └── requirement-traceability-matrix.md      # Matriks penelusuran (RTM) dari Requirement ke Data & UAT
├── analytics/
│   ├── sample_sales.csv                        # Dataset simulasi penjualan multi-cabang & stok harian
│   └── sales_variance_analysis.py              # Skrip Python (Pandas) analisis omzet & risiko stock shrinkage
└── sql/
    └── branch_sales_and_shrinkage.sql          # Kueri SQL rekap omzet cabang, shrinkage, & kanal affiliate

    🚀 Modul & Artefak Utama
Interactive Web Dashboard (index.html, style.css, app.js)

Antarmuka berbasis HTML5, Tailwind CSS, dan Chart.js untuk menampilkan artefak BA/PM dan ringkasan metrik bisnis tanpa memerlukan server backend.

IT Business Analysis & Product Docs (ba-pm/)

User Story & Acceptance Criteria: Format standar Given-When-Then (Gherkin) untuk alur transaksi POS QRIS/Cash, atribusi link Shopee Affiliate (sub_id), dan rekonsiliasi data stok.

Requirement Traceability Matrix (RTM): Pemetaan REQ-01 hingga REQ-04 yang menghubungkan business requirement ke artifact kode/data dan fokus pengujian SIT/UAT.

Python & SQL Data Analytics (analytics/ & sql/)

Sales & Channel Aggregation: Rekap total unit terjual dan omzet (revenue_idr) per cabang dan kanal (POS QRIS, POS Cash, Shopee Affiliate).

Stock Shrinkage Early Warning: Perhitungan selisih stok aktual vs ekspektasi (variance_pct) untuk menandai item dengan risiko susut tinggi (HIGH RISK (< -5%)).

🛠️ Tech Stack & Tools
Frontend Web: HTML5, Tailwind CSS, JavaScript (ES6+), Chart.js

Data Analysis: Python 3.12 (pandas), SQL

BA & PM Frameworks: User Story Mapping, Gherkin BDD, Requirement Traceability Matrix (RTM), SIT/UAT

▶️ Cara Menjalankan Secara Lokal
Clone repositori ini:

git clone [https://github.com/Alwifaisal/ba-pm-analytics-hub..git](https://github.com/Alwifaisal/ba-pm-analytics-hub..git)
cd ba-pm-analytics-hub.
Buka Web Dashboard:

Klik ganda file index.html atau buka melalui ekstensi Live Server di VS Code.

Jalankan Skrip Analisis Python:

pip install pandas
python3 analytics/sales_variance_analysis.py