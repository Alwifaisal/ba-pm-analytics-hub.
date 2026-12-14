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
│   ├── requirement-traceability-matrix.md      # Matriks penelusuran (RTM) dari Requirement ke Data & UAT
│   └── sit-uat-test-cases.md                   # Skenario pengujian SIT & UAT beserta status verifikasi
├── analytics/
│   ├── sample_sales.csv                        # Dataset simulasi penjualan multi-cabang & stok harian
│   └── sales_variance_analysis.py              # Skrip Python (Pandas) analisis omzet & risiko stock shrinkage
└── sql/
    └── branch_sales_and_shrinkage.sql          # Kueri SQL rekap omzet cabang, shrinkage, & kanal affiliate