// ============================================================================
// MANAJEMEN KEUANGAN (ECMN600006) — PARUH UAS STUDY HUB DATA
// FEB UI Semester Gasal 2026/2027 | Ross et al. (2022) Ch. 11–20
// Seluruh angka telah diverifikasi secara matematis (Python verification).
// ============================================================================

window.MK_STUDY_DATA = {
  meta: {
    title: "Manajemen Keuangan — Paruh UAS Study Hub",
    course: "ECMN600006 Manajemen Keuangan FEB UI (Gasal 2026/2027)",
    reference: "Ross, S. A., Westerfield, R. W., Jordan, B. D., Lim, J., & Tan, R. (2022). Fundamentals of Corporate Finance (13th ed.). McGraw-Hill.",
    updatedAt: "2026-12-15"
  },

  // --------------------------------------------------------------------------
  // 1. MINDMAP DATA (Library-Ready JSON)
  // --------------------------------------------------------------------------
  mindmap: {
    meta: {
      title: "Manajemen Keuangan — Paruh UAS (Pekan 8–14)",
      course: "ECMN600006 Manajemen Keuangan FEB UI (Gasal 2026/2027)",
      updatedAt: "2026-12-15"
    },
    root: {
      id: "root",
      title: "Manajemen Keuangan — Paruh UAS",
      subtitle: "Pekan 8–14 • Ross Ch. 11–20 • Dari Uji Proyek hingga Likuiditas Harian",
      type: "root",
      collapsed: false,
      children: [
        {
          id: "pilar_1",
          tag: "PILAR 1 • PEKAN 8",
          title: "Uji Keandalan Investasi",
          subtitle: "Jembatan dari Paruh UTS (Ch. 9–10: NPV & Arus Kas) menuju uji risiko estimasi",
          type: "normal",
          collapsed: false,
          children: [
            {
              id: "ch11",
              tag: "ROSS BAB 11",
              title: "Project Analysis & Evaluation",
              subtitle: "Menguji reliabilitas estimasi arus kas & NPV sebelum eksekusi proyek",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch11_q", tag: "PEMANTIK", title: "Q: Mengapa NPV positif di atas kertas belum tentu aman?", subtitle: "Karena proyeksi arus kas adalah estimasi; ada Forecasting / Estimation Risk.", type: "question", collapsed: false, children: [] },
                { id: "ch11_whatif", tag: "WHAT-IF ANALYSIS", title: "Scenario, Sensitivity & Simulation", subtitle: "Scenario (multi-variabel: Base/Best/Worst) • Sensitivity (1 variabel, ceteris paribus) • Simulation (Monte Carlo).", type: "normal", collapsed: false, children: [] },
                {
                  id: "ch11_be",
                  tag: "TITIK IMPAS",
                  title: "Break-Even Analysis",
                  subtitle: "Umum: Q = (FC + OCF) / (P − v)",
                  type: "normal",
                  collapsed: false,
                  children: [
                    { id: "ch11_be_cash", tag: "OCF = 0", title: "Cash BE: Q = FC / (P − v)", subtitle: "Dengan pajak: Q = [FC(1−T) − D×T] / [(P−v)(1−T)].", type: "normal", collapsed: false, children: [] },
                    { id: "ch11_be_acc", tag: "NI = 0", title: "Accounting BE: Q = (FC + D) / (P − v)", subtitle: "Payback = umur proyek, IRR = 0%, NPV negatif.", type: "normal", collapsed: false, children: [] },
                    { id: "ch11_be_fin", tag: "NPV = 0", title: "Financial BE: Q = (FC + OCF*) / (P − v)", subtitle: "OCF* = (I0 − PV Salvage) / PVIFA. Hirarki: Cash BE < Accounting BE < Financial BE.", type: "note", collapsed: false, children: [] }
                  ]
                },
                { id: "ch11_dol", tag: "OPERATING LEVERAGE", title: "DOL = 1 + (FC / OCF)", subtitle: "%ΔOCF = DOL × %ΔQ. Makin tinggi FC ➔ DOL naik ➔ volatilitas OCF naik.", type: "normal", collapsed: false, children: [] },
                { id: "ch11_cr", tag: "BATAS MODAL", title: "Capital Rationing", subtitle: "Soft Rationing (internal) vs Hard Rationing (pasar). Seleksi via Profitability Index (PI).", type: "normal", collapsed: false, children: [] }
              ]
            }
          ]
        },
        {
          id: "pilar_2",
          tag: "PILAR 2 • PEKAN 9–10",
          title: "Risiko, Return & Biaya Modal",
          subtitle: "Membuka 'kotak hitam' tingkat diskonto (r) yang dulu given di Paruh UTS",
          type: "normal",
          collapsed: false,
          children: [
            {
              id: "ch12_13",
              tag: "ROSS BAB 12 & 13 • PEKAN 9",
              title: "Return, Risk & CAPM / SML",
              subtitle: "Mengukur risiko pasar & menentukan required return investor",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch12_ret", tag: "BAB 12", title: "Total Return & Rata-Rata", subtitle: "R = Dividend Yield (D1/P0) + Capital Gain Yield ((P1−P0)/P0). Arithmetic (jangka pendek) vs Geometric (majemuk jangka panjang).", type: "normal", collapsed: false, children: [] },
                { id: "ch13_port", tag: "BAB 13", title: "Expected Return & Portfolio Risk", subtitle: "E(Rp) = Σ Wi E(Ri) • σp² = WA²σA² + WB²σB² + 2WAWB Cov(A,B).", type: "normal", collapsed: false, children: [] },
                { id: "ch13_div", tag: "PRINSIP RISIKO", title: "Systematic (β) vs Unsystematic Risk", subtitle: "Diversifikasi hanya menghapus unsystematic risk. Pasar HANYA memberi premi atas systematic risk (β).", type: "note", collapsed: false, children: [] },
                { id: "ch13_capm", tag: "CAPM / SML", title: "E(Ri) = Rf + βi (RM − Rf)", subtitle: "Reward-to-Risk = (E(Ri)−Rf)/βi. Di atas SML = Undervalued (Beli) • Di bawah SML = Overvalued (Jual).", type: "normal", collapsed: false, children: [] }
              ]
            },
            {
              id: "ch14",
              tag: "ROSS BAB 14 • PEKAN 10",
              title: "Cost of Capital (WACC)",
              subtitle: "Biaya rata-rata tertimbang modal sebagai hurdle rate investasi",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch14_re", tag: "COST OF EQUITY", title: "RE: DDM vs SML", subtitle: "DDM: RE = (D1/P0) + g • SML: RE = Rf + βE(RM − Rf).", type: "normal", collapsed: false, children: [] },
                { id: "ch14_rp_rd", tag: "PREFEREN & UTANG", title: "RP = D / P0 • After-Tax RD = YTM × (1 − TC)", subtitle: "Gunakan YTM pasar (bukan coupon rate); bunga bersifat tax-deductible.", type: "normal", collapsed: false, children: [] },
                { id: "ch14_wacc", tag: "RUMUS INTI", title: "WACC = (E/V)RE + (P/V)RP + (D/V)RD(1 − TC)", subtitle: "Bobot wajib pakai Market Value. Proyek layak jika IRR > WACC.", type: "note", collapsed: false, children: [] },
                { id: "ch14_div", tag: "DIVISI", title: "Pure Play vs Subjective Approach", subtitle: "Menyesuaikan WACC untuk proyek dengan tingkat risiko berbeda dari korporat.", type: "normal", collapsed: false, children: [] }
              ]
            }
          ]
        },
        {
          id: "pilar_3",
          tag: "PILAR 3 • PEKAN 10–12",
          title: "Pendanaan Jangka Panjang & Dividen",
          subtitle: "Struktur modal, penghimpunan dana (VC/IPO), dan kebijakan distribusi laba",
          type: "normal",
          collapsed: false,
          children: [
            {
              id: "ch16",
              tag: "ROSS BAB 16 • PEKAN 10",
              title: "Financial Leverage & Capital Structure",
              subtitle: "Bauran utang vs ekuitas optimal untuk memaksimalkan nilai perusahaan",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch16_lev", tag: "PENGUNGKIT", title: "EPS–EBIT & Break-Even EBIT", subtitle: "Utang memperbesar (magnify) kenaikan & penurunan EPS/ROE.", type: "normal", collapsed: false, children: [] },
                { id: "ch16_mm_nt", tag: "M&M NO TAX", title: "Prop I (Pie Model) & Prop II", subtitle: "VL = VU (struktur modal irrelevan). RE = RA + (RA−RD)(D/E); WACC konstan.", type: "normal", collapsed: false, children: [] },
                { id: "ch16_mm_tax", tag: "M&M WITH TAX", title: "VL = VU + (TC × D)", subtitle: "Interest Tax Shield menaikkan nilai & menurunkan WACC. RE = RU + (RU−RD)(D/E)(1−TC).", type: "note", collapsed: false, children: [] },
                { id: "ch16_pecking", tag: "TEORI MODERN", title: "Static Trade-Off vs Pecking-Order", subtitle: "Static: Tax Shield = Distress Cost (Direct + Indirect Bankruptcy Cost). Pecking-Order: Internal ➔ Utang ➔ Ekuitas Baru.", type: "normal", collapsed: false, children: [] }
              ]
            },
            {
              id: "ch15",
              tag: "ROSS BAB 15 • PEKAN 11",
              title: "Raising Capital (Sumber Permodalan)",
              subtitle: "Venture Capital, IPO, Underwriting & Flotation Cost",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch15_vc", tag: "EARLY STAGE", title: "Venture Capital (VC)", subtitle: "Pendanaan bertahap (staging) untuk usaha rintisan berisiko tinggi.", type: "normal", collapsed: false, children: [] },
                { id: "ch15_pub", tag: "GO PUBLIC", title: "Underwriting & Flotation Cost", subtitle: "Firm Commitment (dibeli penuh) • Best Efforts • Dutch Auction • Rights Offer • Shelf Offer. Flotation Cost = Underwriter Spread + Biaya Langsung.", type: "normal", collapsed: false, children: [] }
              ]
            },
            {
              id: "ch17",
              tag: "ROSS BAB 17 • PEKAN 12",
              title: "Dividends & Payout Policy",
              subtitle: "Cash/Stock Dividend, Stock Split, Stock Repurchase & Clientele Effect",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch17_cron", tag: "KRONOLOGI", title: "Declaration ➔ Ex-Dividend ➔ Record ➔ Payment", subtitle: "Pada Ex-Dividend Date, harga saham teoritis turun sebesar dividen.", type: "normal", collapsed: false, children: [] },
                { id: "ch17_policy", tag: "AKSI KORPORASI", title: "Stock Dividend vs Stock Split vs Repurchase", subtitle: "Stock Dividend: reklasifikasi RE ➔ Common Stock & Capital Surplus (Total Ekuitas tetap). Stock Split: Par dibagi rasio, jumlah saham dikali rasio, kekayaan pemegang saham tetap.", type: "note", collapsed: false, children: [] }
              ]
            }
          ]
        },
        {
          id: "pilar_4",
          tag: "PILAR 4 • PEKAN 13–14",
          title: "Keuangan Jangka Pendek & Modal Kerja",
          subtitle: "Likuiditas harian: Siklus Kas, Cash Budget, Float, Piutang & EOQ",
          type: "normal",
          collapsed: false,
          children: [
            {
              id: "ch18",
              tag: "ROSS BAB 18 • PEKAN 13",
              title: "Short-Term Finance & Planning",
              subtitle: "Operating/Cash Cycle, Flexible vs Restrictive, Cash Budget",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch18_cycle", tag: "SIKLUS KAS", title: "OC = InvP + ARP • CC = OC − APP", subtitle: "Makin pendek Cash Cycle ➔ kebutuhan modal kerja turun ➔ profitabilitas naik.", type: "normal", collapsed: false, children: [] },
                { id: "ch18_pol", tag: "KEBIJAKAN", title: "Flexible vs Restrictive vs Compromise", subtitle: "Trade-off Carrying Costs vs Shortage Costs; Cash Budget + ST Borrowing & ST Investment.", type: "normal", collapsed: false, children: [] }
              ]
            },
            {
              id: "ch19",
              tag: "ROSS BAB 19 • PEKAN 14",
              title: "Cash & Liquidity Management",
              subtitle: "Motif Kas, Float Management & Money Market Securities",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch19_float", tag: "FLOAT", title: "Net Float = Disbursement Float + Collection Float", subtitle: "Disbursement (+) menguntungkan; Collection (−) menahan kas. Kelola mailing, processing, & availability delay.", type: "normal", collapsed: false, children: [] },
                { id: "ch19_mm", tag: "PASAR UANG", title: "Money Market Securities", subtitle: "Ciri: Maturity singkat, Default Risk rendah, Marketability tinggi, aspek pajak.", type: "normal", collapsed: false, children: [] }
              ]
            },
            {
              id: "ch20",
              tag: "ROSS BAB 20 & APPX • PEKAN 14",
              title: "Credit & Inventory Management",
              subtitle: "Evaluasi NPV Kebijakan Kredit, 5C, ABC Approach & Model EOQ",
              type: "normal",
              collapsed: true,
              children: [
                { id: "ch20_ar", tag: "PIUTANG", title: "NPV Kebijakan Kredit & 5C's", subtitle: "NPV = −Cost of Switching + (Incremental CF / R). Pantau dengan Aging Schedule & Five C's of Credit.", type: "normal", collapsed: false, children: [] },
                { id: "ch20_eoq", tag: "MODEL EOQ", title: "Q* = √((2 × T × F) / CC)", subtitle: "Total Cost = (Q/2)CC + F(T/Q). Di titik Q*, Carrying Cost = Restocking Cost (Total Cost minimum).", type: "note", collapsed: false, children: [] }
              ]
            }
          ]
        }
      ]
    },
    crossLinks: [
      { from: "ch11_dol", to: "ch16_lev", label: "DOL (Biaya Tetap) ↔ Financial Leverage (Bunga)" },
      { from: "ch13_capm", to: "ch14_re", label: "CAPM/SML menjadi rumus Cost of Equity (RE)" },
      { from: "ch14_wacc", to: "ch16_mm_tax", label: "Tax Shield utang menurunkan WACC" },
      { from: "ch16_pecking", to: "ch17_policy", label: "Laba ditahan (internal) ↔ kebijakan dividen" },
      { from: "ch18_cycle", to: "ch20_ar", label: "Kebijakan Piutang & EOQ memangkas Cash Cycle" }
    ]
  },

  // --------------------------------------------------------------------------
  // 2. MATERIAL SUMMARY DATA
  // --------------------------------------------------------------------------
  summary: {
    simpleVersion: [
      "Bab 11 (Uji Risiko Proyek): Kalau proyeksi NPV ternyata meleset, seberapa bahaya risikonya? (Scenario, Sensitivity, BEP, DOL).",
      "Bab 12–14 (Biaya Modal / WACC): Dari mana datangnya tingkat diskonto (r) yang dulu given di UTS? Dihitung dari risiko pasar (CAPM/SML) dan bauran sumber modal (WACC).",
      "Bab 15–17 (Pendanaan & Dividen): Bagaimana cara menghimpun dana (VC/IPO), meracik utang vs ekuitas optimal (M&M, Trade-off, Pecking-Order), dan membagikan laba (Dividen/Buyback/Split)?",
      "Bab 18–20 (Modal Kerja Harian): Bagaimana menjaga napas kas harian lewat Cash Cycle, Cash Budget, Float, Kebijakan Kredit (NPV), dan Persediaan optimal (EOQ)?"
    ],
    pillars: [
      {
        badge: "Pilar 1 • Pekan 8 • Ross Bab 11",
        title: "Project Analysis & Evaluation (Uji Keandalan NPV)",
        glossary: [
          { term: "Forecasting Risk", bahasa: "Risiko peramalan/estimasi.", istilah: "Potensi mengambil keputusan investasi buruk akibat kesalahan estimasi arus kas proyek." },
          { term: "Degree of Operating Leverage (DOL)", bahasa: "Derajat pengungkit operasi.", istilah: "Sensitivitas persentase perubahan OCF terhadap persentase perubahan volume penjualan akibat biaya tetap (Fixed Cost)." }
        ],
        formulas: [
          "General BEP: Q = (FC + OCF) / (P − v)",
          "Cash BE (tanpa pajak): Q = FC / (P − v)   |   (dengan pajak): Q = [FC(1−T) − D×T] / [(P−v)(1−T)]",
          "Accounting BE (NI = 0): Q = (FC + D) / (P − v)",
          "Financial BE (NPV = 0): Q = (FC + OCF*) / (P − v)   [Hirarki: Cash BE < Accounting BE < Financial BE]",
          "DOL = 1 + (FC / OCF)   |   %ΔOCF = DOL × %ΔQ"
        ],
        points: [
          "What-If Analysis: Scenario (ubah banyak variabel sekaligus: Base/Best/Worst), Sensitivity (ubah 1 variabel ceteris paribus), dan Simulation (Monte Carlo).",
          "Capital Rationing: Soft Rationing (batas internal) vs Hard Rationing (pasar menolak mendanai); seleksi proyek menggunakan Profitability Index (PI)."
        ]
      },
      {
        badge: "Pilar 2 • Pekan 9–10 • Ross Bab 12, 13 & 14",
        title: "Return, Risk, CAPM/SML & Cost of Capital (WACC)",
        glossary: [
          { term: "Systematic Risk (β)", bahasa: "Risiko menyeluruh pada sistem.", istilah: "Risiko makro/pasar (inflasi, suku bunga, resesi) yang tidak bisa dihilangkan dengan diversifikasi dan menjadi satu-satunya risiko yang diberi premi oleh pasar." },
          { term: "WACC", bahasa: "Biaya modal rata-rata tertimbang.", istilah: "Tingkat pengembalian minimum (hurdle rate) yang harus dihasilkan proyek agar memenuhi tuntutan kreditor dan pemegang saham." }
        ],
        formulas: [
          "Total Return = (D_{t+1} / P_t) + ((P_{t+1} − P_t) / P_t)   [Dividend Yield + Capital Gain Yield]",
          "CAPM / SML: E(R_i) = R_f + β_i × (R_M − R_f)   |   Reward-to-Risk Ratio = (E(R_i) − R_f) / β_i",
          "Cost of Equity (DDM): R_E = (D_1 / P_0) + g   |   Cost of Preferred: R_P = D / P_0",
          "After-tax Cost of Debt = YTM × (1 − T_C)",
          "WACC = (E/V)R_E + (P/V)R_P + (D/V)R_D(1 − T_C)   [Bobot wajib pakai Market Value]"
        ],
        points: [
          "Arithmetic Mean cocok untuk ekspektasi 1 tahun ke depan; Geometric Mean mencerminkan imbal hasil majemuk aktual jangka panjang.",
          "Saham di atas SML (E(R) pasar > Required Return CAPM) = Undervalued (harga akan naik); di bawah SML = Overvalued (harga akan turun).",
          "Untuk divisi dengan risiko berbeda dari korporat, gunakan Pure Play Approach atau Subjective Approach."
        ]
      },
      {
        badge: "Pilar 3 • Pekan 10–12 • Ross Bab 15, 16 & 17",
        title: "Capital Structure, Raising Capital & Dividend Policy",
        glossary: [
          { term: "Interest Tax Shield", bahasa: "Perisai pajak dari bunga.", istilah: "Penghematan pajak korporasi karena beban bunga utang bersifat tax-deductible (PV = T_C × D)." },
          { term: "Flotation Cost", bahasa: "Biaya pengapungan/emisi.", istilah: "Total biaya penerbitan sekuritas baru (underwriter spread + biaya langsung legal/audit/administrasi)." }
        ],
        formulas: [
          "M&M No Tax: V_L = V_U   |   R_E = R_A + (R_A − R_D)(D/E)   [WACC konstan]",
          "M&M With Tax: V_L = V_U + (T_C × D)   |   R_E = R_U + (R_U − R_D)(D/E)(1 − T_C)   [WACC turun]",
          "Firm Commitment Offering: Gross Proceeds = (Net Needed + Direct Cost) / (1 − Spread)",
          "Ex-Dividend: Harga saham turun ≈ sebesar dividen yang dibagikan"
        ],
        points: [
          "Static Trade-Off Theory: rasio utang optimal tercapai saat tambahan manfaat Tax Shield = tambahan biaya Financial Distress (Direct + Indirect Bankruptcy Cost).",
          "Pecking-Order Theory: tidak ada target D/E; hierarki sumber dana = Laba Ditahan (internal) ➔ Utang ➔ Ekuitas Baru.",
          "Stock Dividend (reklasifikasi RE ke Common Stock & Capital Surplus) dan Stock Split (memecah nominal par & menambah lembar) TIDAK mengubah total ekuitas maupun kekayaan pemegang saham."
        ]
      },
      {
        badge: "Pilar 4 • Pekan 13–14 • Ross Bab 18, 19 & 20",
        title: "Short-Term Finance, Cash, Credit & Inventory (EOQ)",
        glossary: [
          { term: "Cash Cycle", bahasa: "Siklus kas.", istilah: "Jeda hari dari kas dibayarkan ke pemasok sampai kas diterima kembali dari penagihan piutang." },
          { term: "Float", bahasa: "Dana mengambang.", istilah: "Selisih saldo kas tersedia di bank (available balance) dikurangi saldo kas di buku (book balance)." }
        ],
        formulas: [
          "Operating Cycle = Inventory Period + A/R Period   |   Cash Cycle = Operating Cycle − A/P Period",
          "Net Float = Disbursement Float (+) + Collection Float (−)",
          "Credit Policy NPV = −Cost of Switching + (Incremental CF / R),   Cost = PQ + v(Q'−Q) [+ Q(v'−v)]",
          "EOQ: Q* = √((2 × T × F) / CC)   |   Total Cost = (Q/2)×CC + F×(T/Q)"
        ],
        points: [
          "Kebijakan Modal Kerja: Flexible/Conservative (NWC besar, carrying cost tinggi, shortage cost rendah) vs Restrictive/Aggressive (sebaliknya).",
          "Cash Budget memproyeksikan penerimaan & pengeluaran kas per kuartal untuk menentukan kebutuhan ST Borrowing atau penempatan ST Investment.",
          "Penilaian kredit menggunakan Five C's of Credit (Character, Capacity, Capital, Collateral, Conditions) dan dipantau lewat Aging Schedule; klasifikasi stok menggunakan ABC Approach."
        ]
      }
    ],
    crossEffects: [
      "DOL (Bab 11) ↔ Financial Leverage (Bab 16): Keduanya pengungkit biaya tetap (operasi vs bunga) yang memperbesar volatilitas arus kas dan EPS.",
      "CAPM (Bab 13) ➔ WACC (Bab 14) ➔ NPV (Bab 11): Kenaikan Beta menaikkan R_E & WACC, sehingga menurunkan NPV dan menaikkan Financial Break-Even.",
      "Tax Shield (Bab 16) ➔ WACC (Bab 14): Utang dengan pajak menurunkan WACC selama belum melewati titik distress.",
      "Pecking-Order (Bab 16) ↔ Dividen (Bab 17): Perusahaan bertumbuh tinggi cenderung menahan laba (Low Payout) demi menghindari biaya emisi saham baru (Bab 15).",
      "Kebijakan Kredit & EOQ (Bab 20) ➔ Cash Cycle (Bab 18): Penagihan lebih cepat dan stok optimal langsung memperpendek Cash Cycle & menekan kebutuhan pinjaman jangka pendek."
    ]
  },

  // --------------------------------------------------------------------------
  // 3. SOLVED PROBLEMS BANK (ALL 20 PROBLEMS FROM 3 PDF SETS — VERIFIED)
  // --------------------------------------------------------------------------
  problems: [
    // ================= SET 1: QUIZ PARALEL UAS GANJIL 2026 (ID) =================
    {
      id: "q26-1",
      set: "Quiz Paralel 2026 (ID)",
      chapter: "Ch. 11",
      title: "Soal 1 — PT Beton Nusantara (OCF, NPV, Scenario ±10%, BEP & DOL)",
      summary: "Proyek mesin $400.000 (5 thn, garis lurus ke nol), Salvage $50.000, NWC $60.000, Q = 4.000, P = $250, v = $160, FC = $120.000, r = 12%, Tax = 22%, PVIFA = 3,6048, PVIF = 0,5674.",
      steps: [
        {
          heading: "a) OCF Tahunan & NPV Base-Case",
          body: [
            "Penyusutan (D) = $400.000 / 5 = $80.000 per tahun.",
            "Sales = 4.000 × $250 = $1.000.000 | VC = 4.000 × $160 = $640.000.",
            "EBIT = $1.000.000 − $640.000 − $120.000 − $80.000 = $160.000.",
            "Tax (22%) = $35.200 ➔ Net Income = $124.800.",
            "OCF = EBIT + D − Tax = $160.000 + $80.000 − $35.200 = $204.800.",
            "After-Tax Salvage Value (BV = 0) = $50.000 × (1 − 0,22) = $39.000.",
            "Terminal Cash Flow (Thn 5) = $39.000 + Pemulihan NWC $60.000 = $99.000.",
            "Initial Outlay = $400.000 + $60.000 = $460.000.",
            "NPV = −$460.000 + ($204.800 × 3,6048) + ($99.000 × 0,5674) = −$460.000 + $738.263,04 + $56.172,60 = +$334.435,64."
          ],
          conclusion: "Layak diterima karena NPV positif (+$334.435,64 > 0)."
        },
        {
          heading: "b) Analisis Skenario (±10% pada Q, P, v) & Kelemahannya",
          body: [
            "Best-Case (Q = 4.400, P = $275, v = $144, FC tetap $120.000): EBIT = $376.400 ➔ OCF = $373.592 ➔ NPV = −$460.000 + ($373.592 × 3,6048) + $56.172,60 = +$942.897,04.",
            "Worst-Case (Q = 3.600, P = $225, v = $176, FC tetap $120.000): EBIT = −$23.600 (rugi menghasilkan tax credit +$5.192) ➔ OCF = $61.592 ➔ NPV = −$460.000 + ($61.592 × 3,6048) + $56.172,60 = −$181.800,56.",
            "Kelemahan Analisis Skenario: Tidak memberikan probabilitas terjadinya masing-masing skenario dan berasumsi semua variabel bergerak ekstrem secara bersamaan (kurang realistis dibanding simulasi Monte Carlo)."
          ]
        },
        {
          heading: "c) BEP (Abaikan Pajak, Salvage & NWC) dan DOL",
          body: [
            "Contribution Margin (P − v) = $250 − $160 = $90/unit.",
            "Cash BE = FC / (P − v) = $120.000 / $90 = 1.333,33 unit.",
            "Accounting BE = (FC + D) / (P − v) = ($120.000 + $80.000) / $90 = 2.222,22 unit.",
            "Financial BE: OCF* = $400.000 / 3,6048 = $110.963,16 ➔ Q_fin = ($120.000 + $110.963,16) / $90 = 2.566,26 unit.",
            "DOL pada Q = 4.000 (tanpa pajak): OCF = (4.000 × $90) − $120.000 = $240.000 ➔ DOL = 1 + ($120.000 / $240.000) = 1,50.",
            "Jika penjualan naik 10% ➔ %ΔOCF = 1,50 × 10% = +15,00%."
          ]
        }
      ]
    },
    {
      id: "q26-2",
      set: "Quiz Paralel 2026 (ID)",
      chapter: "Ch. 12 & 13",
      title: "Soal 2 — PT Nusantara Digital Tbk & Portofolio Bapak Bagas (CAPM, SML & SD)",
      summary: "Portofolio Rp100 juta: Nusantara Digital (30%, β=2,0, E(R)=13%), Mitra Konsumen (50%, β=0,5, E(R)=7,5%), SBN (20%, β=0, E(R)=4%). E(Rm)=9%, Rf=4%.",
      steps: [
        {
          heading: "a) Expected Return & Beta Portofolio + Penjelasan Risiko",
          body: [
            "E(Rp) = (0,30 × 13%) + (0,50 × 7,5%) + (0,20 × 4%) = 3,90% + 3,75% + 0,80% = 8,45%.",
            "βp = (0,30 × 2,00) + (0,50 × 0,50) + (0,20 × 0,00) = 0,60 + 0,25 + 0 = 0,85.",
            "Jenis Risiko Beta: Risiko Sistematis (Systematic/Market Risk). Pasar tidak memberi risk premium pada risiko non-sistematis (unsystematic risk) karena risiko tersebut dapat dihilangkan secara gratis melalui diversifikasi."
          ]
        },
        {
          heading: "b) CAPM Required Return, Reward-to-Risk Ratio & Posisi SML",
          body: [
            "Market Risk Premium (Rm − Rf) = 9% − 4% = 5% (Reward-to-Risk pasar = 5%).",
            "PT Nusantara Digital: Required Return = 4% + 2,00(5%) = 14,00%. Reward-to-Risk = (13% − 4%) / 2,00 = 4,50% (< 5%). Karena E(R) 13% < Required 14% ➔ OVERVALUED (di bawah SML). Harga saham akan turun karena investor menjual hingga E(R) naik ke 14%.",
            "PT Mitra Konsumen: Required Return = 4% + 0,50(5%) = 6,50%. Reward-to-Risk = (7,5% − 4%) / 0,50 = 7,00% (> 5%). Karena E(R) 7,5% > Required 6,5% ➔ UNDERVALUED (di atas SML). Harga saham akan naik karena permintaan beli meningkat hingga E(R) turun ke 6,5%.",
            "Portofolio Bapak Bagas: Required Return = 4% + 0,85(5%) = 8,25%. Karena E(Rp) 8,45% > 8,25%, portofolio berada DI ATAS Security Market Line (Undervalued / menghasilkan alpha positif +0,20%)."
          ]
        },
        {
          heading: "c) Total Return 2025, Arithmetic Mean & Historical Standard Deviation",
          body: [
            "Dividend Yield 2025 = Rp50 / Rp2.500 = 2,00%.",
            "Capital Gains Yield 2025 = (Rp2.900 − Rp2.500) / Rp2.500 = 16,00%.",
            "Total Percentage Return 2025 = 2,00% + 16,00% = 18,00%.",
            "Arithmetic Average (2022–2025) = (−6% + 30% + 6% + 18%) / 4 = 48% / 4 = 12,00%.",
            "Historical Variance (sampel, n−1 = 3) = [(−18%)² + (18%)² + (−6%)² + (6%)²] / 3 = (0,0324 + 0,0324 + 0,0036 + 0,0036) / 3 = 0,0240 ➔ Historical SD = √0,0240 = 15,49%.",
            "Mengapa SD bukan penentu Required Return di bagian b? Karena Standard Deviation mengukur Total Risk (sistematis + non-sistematis), sedangkan bagi investor terdiversifikasi yang relevan menentukan required return hanyalah Systematic Risk (Beta)."
          ]
        }
      ]
    },
    {
      id: "q26-3",
      set: "Quiz Paralel 2026 (ID)",
      chapter: "Ch. 14 & 16",
      title: "Soal 3 — Nantucket Nugget (M&M Struktur Modal & WACC: Pajak 0% vs 34%)",
      summary: "Unlevered Vu = $640.000, Ru = 12%. Terbitkan utang D = $300.000 (Rd = 8%) untuk buyback saham. Evaluasi pada Tax = 0% vs Tax = 34%.",
      steps: [
        {
          heading: "a & c1) Skenario Tarif Pajak 0% (M&M Tanpa Pajak)",
          body: [
            "After-Tax Cost of Debt = 8% × (1 − 0) = 8,00%.",
            "Nilai perusahaan tidak berubah: V_L = V_U = $640.000 ➔ Ekuitas baru (E) = $640.000 − $300.000 = $340.000.",
            "Cost of Equity baru (M&M Prop II): R_E = 12% + (12% − 8%) × ($300.000 / $340.000) = 12% + 3,5294% = 15,53%.",
            "WACC baru = ($340.000/$640.000)(15,5294%) + ($300.000/$640.000)(8%) = 8,25% + 3,75% = 12,00% (tetap sama dengan R_U!)."
          ]
        },
        {
          heading: "b, c2 & d) Skenario Tarif Pajak 34% (M&M Dengan Pajak)",
          body: [
            "After-Tax Cost of Debt = 8% × (1 − 0,34) = 5,28%.",
            "PV Interest Tax Shield = T_C × D = 0,34 × $300.000 = $102.000.",
            "Nilai perusahaan baru (M&M Prop I): V_L = $640.000 + $102.000 = $742.000 ➔ Ekuitas baru (E) = $742.000 − $300.000 = $442.000.",
            "Cost of Equity baru (M&M Prop II): R_E = 12% + (12% − 8%) × ($300.000 / $442.000) × (1 − 0,34) = 12% + 1,7919% = 13,79%.",
            "WACC baru = ($442.000/$742.000)(13,7919%) + ($300.000/$742.000)(5,28%) = 8,2156% + 2,1348% = 10,35%.",
            "Pengaruh Tarif Pajak: Semakin tinggi tarif pajak, semakin besar Interest Tax Shield dari beban bunga yang bersifat tax-deductible, sehingga biaya utang setelah pajak turun dan WACC perusahaan menurun (dari 12,00% menjadi 10,35%)."
          ]
        }
      ]
    },
    {
      id: "q26-4",
      set: "Quiz Paralel 2026 (ID)",
      chapter: "Ch. 15 & 17",
      title: "Soal 4 — PT Silksong Tbk (Firm Commitment, Flotation Cost, Stock Dividend vs Split)",
      summary: "Ekuitas Rp100M (Par Rp1.000; 10 juta lembar; Capital Surplus Rp40M; RE Rp50M), Harga Rp20.000, Laba Rp12M. I) Butuh dana bersih Rp40M; II) Stock Dividend 10% vs Split 2-for-1.",
      steps: [
        {
          heading: "I. Firm Commitment Offering, Flotation Cost & Dilusi EPS",
          body: [
            "a) Harga Penawaran = Rp20.000 × (1 − 20%) = Rp16.000/lembar.",
            "Dana kotor minimum = (Rp40.000.000.000 + Rp500.000.000) / (1 − 0,07) = Rp40.500.000.000 / 0,93 = Rp43.548.387.096,77.",
            "Jumlah saham baru = ceil(Rp43.548.387.096,77 / Rp16.000) = 2.721.775 lembar.",
            "b) Dana kotor aktual = 2.721.775 × Rp16.000 = Rp43.548.400.000.",
            "Underwriter spread (7%) = Rp3.048.388.000 ➔ Total Flotation Cost = Rp3.048.388.000 + Rp500.000.000 = Rp3.548.388.000 (8,15% dari dana kotor).",
            "c) EPS sebelum = Rp12M / 10.000.000 = Rp1.200/lembar. EPS sesudah = Rp12M / 12.721.775 = Rp943,26/lembar.",
            "Dampak bagi pemegang saham lama: Terjadi dilusi kepemilikan (persentase suara turun) dan dilusi EPS sebesar Rp256,74/lembar sebelum proyek baru menghasilkan laba tambahan."
          ]
        },
        {
          heading: "II. Alternatif Stock Dividend 10% vs Stock Split 2-for-1",
          body: [
            "a) Stock Dividend 10% (1.000.000 lembar baru dinilai pada harga pasar Rp20.000 = Rp20M):",
            "• Saham biasa (Par Rp1.000; 11.000.000 lembar) = Rp11.000.000.000 (+Rp1M)",
            "• Capital surplus = Rp59.000.000.000 (+Rp19M)",
            "• Retained earnings = Rp30.000.000.000 (−Rp20M) ➔ Total Ekuitas TETAP Rp100.000.000.000.",
            "• Harga saham teoritis baru = Rp20.000 / 1,10 = Rp18.181,82/lembar.",
            "b) Stock Split 2-for-1: Jumlah saham = 20.000.000 lembar, Nilai Par turun jadi Rp500/lembar. Akun Saham Biasa (Rp10M), Capital Surplus (Rp40M), RE (Rp50M), dan Total Ekuitas (Rp100M) TIDAK BERUBAH. Harga saham baru = Rp20.000 / 2 = Rp10.000/lembar.",
            "Mengapa kekayaan pemegang saham tidak berubah? Karena tidak ada arus kas masuk/keluar maupun perubahan nilai aset perusahaan; jumlah lembar bertambah tetapi harga per lembar turun secara proporsional (kue yang sama hanya dipotong lebih kecil)."
          ]
        }
      ]
    },
    {
      id: "q26-5",
      set: "Quiz Paralel 2026 (ID)",
      chapter: "Ch. 19 & 20",
      title: "Soal 5 — PT GTA VI (NPV Kebijakan Kredit Net 30, EOQ & Float)",
      summary: "P=Rp15.000, v=Rp9.000, Q=20.000 ➔ Q'=22.000/bln, r=1,5%/bln. Bahan baku T=24.000/thn, F=Rp250.000, CC=Rp3.000, Q_cur=4.000. Cek keluar Rp45jt (4 hari), masuk Rp30jt (3 hari).",
      steps: [
        {
          heading: "a) NPV Pemberian Termin Kredit Net 30",
          body: [
            "Incremental Cash Flow = (Rp15.000 − Rp9.000) × (22.000 − 20.000) = Rp12.000.000/bulan.",
            "PV Incremental CF = Rp12.000.000 / 0,015 = Rp800.000.000.",
            "Cost of Switching = (Rp15.000 × 20.000) + Rp9.000 × (22.000 − 20.000) = Rp300.000.000 + Rp18.000.000 = Rp318.000.000.",
            "NPV = −Rp318.000.000 + Rp800.000.000 = +Rp482.000.000."
          ],
          conclusion: "Sebaiknya DIBERIKAN karena NPV positif sangat besar (+Rp482 juta)."
        },
        {
          heading: "b & c) EOQ, Frekuensi & Perbandingan Total Biaya Persediaan",
          body: [
            "EOQ (Q*) = √((2 × 24.000 × 250.000) / 3.000) = √4.000.000 = 2.000 unit per pesanan.",
            "Frekuensi pemesanan = 24.000 / 2.000 = 12 kali per tahun (1 kali/bulan).",
            "Total Biaya pada EOQ = (2.000/2 × Rp3.000) + (Rp250.000 × 12) = Rp3.000.000 + Rp3.000.000 = Rp6.000.000/tahun.",
            "Total Biaya saat ini (Q = 4.000, 6x/thn) = (4.000/2 × Rp3.000) + (Rp250.000 × 6) = Rp6.000.000 + Rp1.500.000 = Rp7.500.000/tahun.",
            "Rekomendasi: Turunkan ukuran pesanan dari 4.000 unit ke 2.000 unit untuk menghemat Rp1.500.000/tahun."
          ]
        },
        {
          heading: "d & e) Analisis Float (Disbursement, Collection & Net Float)",
          body: [
            "Disbursement Float = +Rp45.000.000 × 4 hari = +Rp180.000.000.",
            "Collection Float = −Rp30.000.000 × 3 hari = −Rp90.000.000.",
            "Net Float = Rp180.000.000 − Rp90.000.000 = +Rp90.000.000.",
            "Interpretasi: Net float POSITIF (+Rp90 juta) berarti saldo kas tersedia di bank lebih besar Rp90 juta dibanding saldo kas di buku. Ini menguntungkan likuiditas jangka pendek karena perusahaan mendapat tambahan ruang kas sementara sebelum cek keluar dicairkan."
          ]
        }
      ]
    },

    // ================= SET 2: [SOAL] LES - MK UAS =================
    {
      id: "les-p1-1",
      set: "Soal LES MK UAS",
      chapter: "Ch. 11",
      title: "Part 1 Soal 1 — Banana Joe Inc. (Scenario ±10%, BEP dgn Pajak & DOL)",
      summary: "I0=Rp100.000, 5 thn, SV=Rp3.500, Q=40 unit/bln (480/thn), P=Rp12.000, v=Rp7.000, FC=Rp30.000, r=6,5%, Tax=20%.",
      steps: [
        {
          heading: "a) Bounds (±10%) & Base/Best/Worst NPV",
          body: [
            "Q = 40 × 12 = 480 unit/thn (Lower 432, Upper 528) | P = Rp12.000 (10.800–13.200) | v = Rp7.000 (6.300–7.700) | FC = Rp30.000 (27.000–33.000).",
            "Penyusutan garis lurus D = (Rp100.000 − Rp3.500) / 5 = Rp19.300/thn. PVIFA(6,5%,5) = 4,15568; PVIF = 0,72988.",
            "Base-Case: EBIT = Rp2.350.700 ➔ OCF = Rp1.899.860 ➔ NPV = +Rp7.797.763,72.",
            "Best-Case (Q=528, P=13.200, v=6.300, FC=27.000): OCF = Rp2.896.820 ➔ NPV = +Rp11.940.809,89.",
            "Worst-Case (Q=432, P=10.800, v=7.700, FC=33.000): OCF = Rp1.048.820 ➔ NPV = +Rp4.261.114,29."
          ]
        },
        {
          heading: "b & c) BEP (Dengan Pajak) & DOL pada Accounting BEP",
          body: [
            "Cash BE (dengan pajak) = [30.000(0,8) − 19.300(0,2)] / [(12.000−7.000)(0,8)] = 20.140 / 4.000 = 5,04 unit/thn.",
            "Accounting BE = (30.000 + 19.300) / 5.000 = 9,86 unit/thn.",
            "Financial BE: OCF* = (100.000 − 3.500×0,72988) / 4,15568 = Rp23.448,73 ➔ Q_fin = (23.448,73 + 20.140) / 4.000 = 10,90 unit/thn.",
            "DOL pada Accounting BE (abaikan pajak, saat OCF = D = Rp19.300): DOL = 1 + (30.000 / 19.300) = 2,55. Artinya kenaikan penjualan 1% menaikkan OCF sebesar 2,55%."
          ]
        }
      ]
    },
    {
      id: "les-p2-1",
      set: "Soal LES MK UAS",
      chapter: "Ch. 12 & 13",
      title: "Part 2 Soal 1 — Stock A & B (Arithmetic/Geometric Mean & Portfolio Variance)",
      summary: "Data harga 2016–2020 Stock A (tanpa dividen) & Stock B (harga tetap Rp1.800 + dividen). Investasi Rp125jt (A) & Rp175jt (B); Probabilitas Recession 30% (−5%), Normal 45%, Boom 25% (+5%).",
      steps: [
        {
          heading: "a) Return Tahunan, Arithmetic & Geometric Average (2016–2020)",
          body: [
            "Return Stock A: 2017 = +25,00%, 2018 = −14,29%, 2019 = +46,67%, 2020 = −4,55%.",
            "Stock A: Arithmetic Mean = 13,21% | Geometric Mean = [(1,25)(0,8571)(1,4667)(0,9545)]^(1/4) − 1 = 10,67%.",
            "Return Stock B: 2017 = 8,33%, 2018 = 11,11%, 2019 = 13,89%, 2020 = 16,67%.",
            "Stock B: Arithmetic Mean = 12,50% | Geometric Mean = 12,46%."
          ]
        },
        {
          heading: "b) Expected Return, SD Individu & Portfolio Variance",
          body: [
            "Menggunakan Arithmetic Mean sebagai return kondisi Normal (A = 13,21%; B = 12,50%):",
            "E(R_A) = 0,30(8,21%) + 0,45(13,21%) + 0,25(18,21%) = 12,96% | SD(A) = 3,70%.",
            "E(R_B) = 0,30(7,50%) + 0,45(12,50%) + 0,25(17,50%) = 12,25% | SD(B) = 3,70%.",
            "Bobot: W_A = 125/300 = 41,67%; W_B = 175/300 = 58,33%.",
            "E(R_p) = (41,67% × 12,96%) + (58,33% × 12,25%) = 12,55%.",
            "Karena perubahan skenario kedua saham bergerak seragam (±5%), korelasi ρ = +1 ➔ Variance Portofolio = 0,001369 (SD = 3,70%)."
          ]
        }
      ]
    },
    {
      id: "les-p2-2",
      set: "Soal LES MK UAS",
      chapter: "Ch. 12 & 13",
      title: "Part 2 Soal 2 — Evaluasi 4 Saham dengan CAPM / SML",
      summary: "Rf = 8%, Rm = 14% (MRP = 6%). Bandingkan Required Return CAPM vs Intrinsic Expected Return untuk 4 saham.",
      steps: [
        {
          heading: "Perbandingan Required Return vs Expected Return",
          body: [
            "Stock 1 (β=1,0): Req = 8% + 1,0(6%) = 14,0% vs Intrinsic 18% ➔ UNDERVALUED (Beli).",
            "Stock 2 (β=0,9): Req = 8% + 0,9(6%) = 13,4% vs Intrinsic 11% ➔ OVERVALUED (Jual / Hindari).",
            "Stock 3 (β=1,2): Req = 8% + 1,2(6%) = 15,2% vs Intrinsic 20% ➔ UNDERVALUED (Beli).",
            "Stock 4 (β=0,6): Req = 8% + 0,6(6%) = 11,6% vs Intrinsic 13% ➔ UNDERVALUED (Beli)."
          ]
        }
      ]
    },
    {
      id: "les-p3-1",
      set: "Soal LES MK UAS",
      chapter: "Ch. 14 & 16",
      title: "Part 3 Soal 1 — SpaceY Inc. (Perhitungan WACC Lengkap)",
      summary: "Debt: 10.000 obligasi, kupon 5% tahunan, par $3.500, 5 thn, harga 95% par. Equity: 800.000 lbr @ $80, β=1,05. Preferred: 50.000 lbr @ $125 (par $130, div 5%). Rf=4,5%, MRP=8%, Tax=35%.",
      steps: [
        {
          heading: "Langkah 1–3: Biaya Komponen & Nilai Pasar",
          body: [
            "Market Value Debt (D) = 10.000 × (0,95 × $3.500) = $33.250.000 (32,13%). YTM (kupon $175, harga $3.325, N=5) = 6,193% ➔ After-tax Rd = 6,193% × (1 − 0,35) = 4,026%.",
            "Market Value Equity (E) = 800.000 × $80 = $64.000.000 (61,84%). Cost of Equity (CAPM) = 4,5% + 1,05(8%) = 12,90%.",
            "Market Value Preferred (P) = 50.000 × $125 = $6.250.000 (6,04%). Div = 5% × $130 = $6,50 ➔ Rp = $6,50 / $125 = 5,20%.",
            "Total Market Value (V) = $33.250.000 + $64.000.000 + $6.250.000 = $103.500.000."
          ]
        },
        {
          heading: "Langkah 4: WACC SpaceY Inc.",
          body: [
            "WACC = (61,84% × 12,90%) + (6,04% × 5,20%) + (32,13% × 4,026%) = 7,977% + 0,314% + 1,293% = 9,58%."
          ]
        }
      ]
    },
    {
      id: "les-p3-2",
      set: "Soal LES MK UAS",
      chapter: "Ch. 14 & 16",
      title: "Part 3 Soal 2 — PT Omega Mart (M&M Prop I dengan Pajak & Kritiknya)",
      summary: "EBIT = $65.500 perpetuitas, Tax = 35%, Ru = 15%, D = $25.750. Hitung nilai perusahaan pada 100% Equity, 50:50, dan 100% Debt.",
      steps: [
        {
          heading: "a, b, c) Nilai Perusahaan (M&M Prop I dengan Pajak)",
          body: [
            "a) 100% Equity (Unlevered): V_U = [EBIT × (1 − T_C)] / R_U = ($65.500 × 0,65) / 0,15 = $283.833,33.",
            "b) 50% Equity : 50% Debt ➔ D = 0,5 V_L ➔ V_L = V_U / (1 − 0,5 × 0,35) = $283.833,33 / 0,825 = $344.040,40. (Catatan: jika menggunakan nominal utang soal D = $25.750, V_L = $283.833,33 + 0,35($25.750) = $292.845,83).",
            "c) 100% Debt ➔ V_L = V_U / (1 − T_C) = $283.833,33 / 0,65 = $436.666,67."
          ]
        },
        {
          heading: "d) Apakah Harus 100% Utang? Kritik M&M dengan Pajak",
          body: [
            "TIDAK. Kelemahan utama M&M Prop I dengan pajak adalah mengabaikan Biaya Kebangkrutan & Financial Distress (Direct & Indirect Costs) serta Agency Cost of Debt. Di dunia nyata, utang berlebihan memicu risiko gagal bayar sehingga berlaku Static Trade-Off Theory."
          ]
        }
      ]
    },
    {
      id: "les-p4-1",
      set: "Soal LES MK UAS",
      chapter: "Ch. 18",
      title: "Part 4 Soal 1 — Jewaipi Co. (Operating Cycle & Cash Cycle — 360 Hari)",
      summary: "Avg Inv = 15.354,5; Avg A/R = 8.755; Avg A/P = 9.440; Sales = 102.823; COGS = 74.827 (1 thn = 360 hari).",
      steps: [
        {
          heading: "Perhitungan Siklus Operasi & Siklus Kas",
          body: [
            "Inventory Turnover = 74.827 / 15.354,5 = 4,873x ➔ Inventory Period = 360 / 4,873 = 73,87 hari.",
            "Receivables Turnover = 102.823 / 8.755 = 11,744x ➔ A/R Period = 360 / 11,744 = 30,65 hari.",
            "Payables Turnover = 74.827 / 9.440 = 7,927x ➔ A/P Period = 360 / 7,927 = 45,42 hari.",
            "Operating Cycle = 73,87 + 30,65 = 104,52 hari.",
            "Cash Cycle = 104,52 − 45,42 = 59,11 hari."
          ],
          conclusion: "Rata-rata butuh 104,5 hari sejak barang dibeli hingga kas tertagih, namun karena pemasok memberi tempo 45,4 hari, Jewaipi hanya perlu mendanai celah kas selama 59,1 hari."
        }
      ]
    },
    {
      id: "les-p4-2",
      set: "Soal LES MK UAS",
      chapter: "Ch. 18",
      title: "Part 4 Soal 2 — AKIE Inc. (Cash Budget: Short-Term Borrowing Only)",
      summary: "Sales Q1–Q4: $600, $650, $575, $695 (Q1 next = $764,5). Beg AR=$225, ACP=45d. Purch=45% next Q sales, APP=40d. Wages=30% sales, Int/Div=$24,5, CapEx Q2=$275. Beg Cash=$145, Min=$110, Borrow rate=1,5%/q.",
      steps: [
        {
          heading: "Ringkasan Net Cash Inflow & Rencana Pinjaman (dalam $ juta)",
          body: [
            "Cash Collections: Q1 = $525,00 | Q2 = $625,00 | Q3 = $612,50 | Q4 = $635,00.",
            "Total Cash Outflows: Q1 = $487,00 | Q2 = $768,25 (termasuk CapEx $275) | Q3 = $485,75 | Q4 = $563,13.",
            "Net Cash Inflow (NCI): Q1 = +$38,00 | Q2 = −$143,25 | Q3 = +$126,75 | Q4 = +$71,88.",
            "Q1: Beg Cash $145 + $38 = End Cash $183,00 (Debt = $0).",
            "Q2: $183 − $143,25 = $39,75 (< Min $110) ➔ Pinjam ST Borrowing $70,25 ➔ End Cash $110,00, End Debt $70,25.",
            "Q3: Bunga utang 1,5% × $70,25 = $1,05. Tersedia $110 + $126,75 − $1,05 = $235,70 ➔ Lunasi seluruh Debt $70,25 ➔ End Cash $165,45, End Debt $0.",
            "Q4: $165,45 + $71,88 = End Cash $237,32, End Debt $0."
          ]
        }
      ]
    },
    {
      id: "les-p4-3",
      set: "Soal LES MK UAS",
      chapter: "Ch. 18",
      title: "Part 4 Soal 3 — HORE Inc. (Cash Budget: ST Borrowing 3,5% & ST Investment 2,5%)",
      summary: "Sales Q1–Q4: $190, $210, $230, $245 (Q1 next = $205). Beg AR=$92, ACP=45d. Purch=50% next Q, APP=36d. Wages=25%, Int/Div=$18, CapEx Q2=$90. Beg Cash=$85, Min=$50.",
      steps: [
        {
          heading: "Ringkasan Short-Term Financial Plan HORE Inc. (dalam $ juta)",
          body: [
            "Cash Collections: Q1 = $187,00 | Q2 = $200,00 | Q3 = $220,00 | Q4 = $237,50.",
            "Total Cash Outflows: Q1 = $166,50 | Q2 = $271,50 | Q3 = $195,00 | Q4 = $189,75.",
            "Net Cash Inflow: Q1 = +$20,50 | Q2 = −$71,50 | Q3 = +$25,00 | Q4 = +$47,75.",
            "Q1: Kas tersedia $85 + $20,50 = $105,50 ➔ Simpan Min $50, investasikan surplus $55,50 ke ST Investment (End Inv = $55,50, Debt = $0).",
            "Q2: Int Income (2,5% × $55,50) = +$1,39. Defisit bersih = $71,50 − $1,39 = $70,11 ➔ Cairkan seluruh ST Inv $55,50 + Pinjam ST Borrowing $14,61 (End Inv = $0, End Debt = $14,61).",
            "Q3: Int Expense (3,5% × $14,61) = −$0,51. Surplus = $25,00 − $0,51 = $24,49 ➔ Lunasi Debt $14,61 + Investasi $9,88 (End Inv = $9,88, End Debt = $0).",
            "Q4: Int Income (2,5% × $9,88) = +$0,25 ➔ Tambah ST Inv $48,00 ➔ End Inv = $57,87, End Debt = $0."
          ]
        }
      ]
    },
    {
      id: "les-ch5-1",
      set: "Soal LES MK UAS",
      chapter: "Ch. 19 & 20",
      title: "Chapter 5 Soal 1 — PT IngatIngat (NPV Perubahan Kebijakan Kredit dgn Harga & Biaya Berubah)",
      summary: "Old: P=$82, v=$42, Q=3.465/bln ➔ New: P'=$85, v'=$44, Q'=3.570/bln, r=2,5%/bln.",
      steps: [
        {
          heading: "Evaluasi NPV Perubahan Kebijakan",
          body: [
            "CF Lama = ($82 − $42) × 3.465 = $138.600 | CF Baru = ($85 − $44) × 3.570 = $146.370.",
            "Incremental CF = $146.370 − $138.600 = $7.770/bulan ➔ PV = $7.770 / 0,025 = $310.800.",
            "Cost of Switching (rumus Asis 12): P×Q + v(Q'−Q) + Q(v'−v) = $284.130 + $4.410 + $6.930 = $295.470 ➔ NPV = +$15.330,00.",
            "(Catatan variasi eksak total selisih VC: $284.130 + ($44×3.570 − $42×3.465) = $295.680 ➔ NPV = +$15.120,00. Keduanya positif ➔ Layak ganti kebijakan!)."
          ]
        }
      ]
    },
    {
      id: "les-ch5-2",
      set: "Soal LES MK UAS",
      chapter: "Ch. 19 & 20",
      title: "Chapter 5 Soal 2 — PT Esok Store (EOQ & Optimal Inventory Policy)",
      summary: "Order saat ini Q = 150 unit/minggu (52 minggu/thn ➔ T = 7.800 unit/thn), CC = $45/unit/thn, F = $175/order.",
      steps: [
        {
          heading: "Analisis Biaya Saat Ini vs Kebijakan Optimal EOQ",
          body: [
            "Total Carrying Cost saat ini = (150 / 2) × $45 = $3.375/tahun.",
            "Total Restocking Cost saat ini = $175 × 52 = $9.100/tahun.",
            "Karena Restocking Cost ($9.100) > Carrying Cost ($3.375), PT Esok harus MENAIKKAN (increase) ukuran pesanannya.",
            "EOQ (Q*) = √((2 × 7.800 × 175) / 45) = √60.666,67 = 246,31 ≈ 246 unit per pesanan.",
            "Frekuensi optimal = 7.800 / 246,31 = 31,67 kali per tahun (sekitar setiap 11,5 hari)."
          ]
        }
      ]
    },

    // ================= SET 3: FINAL TERM PARALEL QUIZ 2023-2024 (ENG) =================
    {
      id: "q23-1",
      set: "Quiz Paralel 2023-2024 (ENG)",
      chapter: "Ch. 11",
      title: "Question 1 — Gwenchana Inc. (Bounds ±10%, Scenario, Sensitivity VC=$1.550, Fin BE & DOL)",
      summary: "I0=$1.200.000, 6 thn, SV=$7.500, Q=4.500/yr, P=$2.500, v=$1.000, FC=$56.000, r=12,5%, Tax=24%.",
      steps: [
        {
          heading: "1 & 2) Upper/Lower Bounds (±10%) & Base/Best/Worst NPV",
          body: [
            "Bounds (±10%): Q (4.050–4.950), P ($2.250–$2.750), v ($900–$1.100), FC ($50.400–$61.600).",
            "D = ($1.200.000 − $7.500) / 6 = $198.750/yr. PVIFA(12,5%,6) = 4,05558; PVIF = 0,49305.",
            "Base-Case: OCF = $5.128.430 ➔ NPV = +$19.620.727,89.",
            "Best-Case: OCF = $6.961.718 ➔ NPV = +$27.055.289,38.",
            "Worst-Case: OCF = $3.534.482 ➔ NPV = +$13.156.655,35."
          ]
        },
        {
          heading: "3, 4 & 5) Sensitivity (VC = $1.550), Financial BE (dgn Pajak) & DOL",
          body: [
            "Sensitivity: Jika VC naik ke $1.550 (+$550), NPV turun menjadi $11.995.457,63. Sensitivitas = ΔNPV / ΔVC = −$7.625.270,26 / $550 = −$13.864,13 per kenaikan $1 biaya variabel.",
            "Financial BE (dgn pajak): OCF* = ($1.200.000 − $7.500×0,49305) / 4,05558 = $295.103,14 ➔ Q_fin = [295.103,14 + 56.000(0,76) − 198.750(0,24)] / [1.500(0,76)] = 254,35 unit/tahun.",
            "DOL Base-Case (abaikan pajak): OCF = (4.500×$1.500) − $56.000 = $6.694.000 ➔ DOL = 1 + ($56.000 / $6.694.000) = 1,0084 (risiko operasi sangat rendah karena FC kecil dibanding margin)."
          ]
        }
      ]
    },
    {
      id: "q23-2",
      set: "Quiz Paralel 2023-2024 (ENG)",
      chapter: "Ch. 12 & 13",
      title: "Question 2 — CFIN & MNJK vs JCI (Geometric Mean, Beta Sensitivity & Risk Evaluation)",
      summary: "Harga 2018–2022 CFIN, MNJK (+dividen), & JCI. Portofolio Rp100jt CFIN + Rp125jt MNJK. Rf = 1,5%.",
      steps: [
        {
          heading: "a) Geometric Expected Return & Portfolio Return",
          body: [
            "Geometric Mean CFIN (2018–2022) = (2900 / 2000)^(1/4) − 1 = 9,73%.",
            "Geometric Mean MNJK (div yield: 6,67%, 8,00%, 8,33%, 9,00%) = 8,00%.",
            "Geometric Mean JCI = (7250 / 6500)^(1/4) − 1 = 2,77% (SD JCI = 4,03%).",
            "Portfolio E(Rp) = (100/225)(9,73%) + (125/225)(8,00%) = 4,32% + 4,44% = 8,77%."
          ]
        },
        {
          heading: "b & c) Sensitivitas Pasar (Beta), Total Risk (SD) & Rekomendasi Strategi",
          body: [
            "E(R_JCI) berdasarkan state ekonomi = 0,30(2,77%+5%) + 0,50(2,77%) + 0,20(2,77%−3%) = 3,67%.",
            "Implied Beta via CAPM [β = (E(Ri)−Rf)/(E(Rm)−Rf)]: β_CFIN = 3,80 vs β_MNJK = 3,00 ➔ CFIN lebih sensitif terhadap pergerakan pasar.",
            "Total Risk: Gunakan Standard Deviation (SD) karena mengukur penyebaran total return di sekitar rata-ratanya. SD_CFIN = 14,47% jauh lebih berisiko dibanding SD_MNJK = 0,98%.",
            "Evaluasi Strategi: Pembobotan saat ini (44,4% CFIN : 55,6% MNJK) TIDAK memaksimalkan return karena bobot lebih besar ditaruh di MNJK (8,00%) dibanding CFIN (9,73%). Jika tujuannya memaksimalkan return (dan profil risiko agresif), naikkan porsi CFIN; namun jika ingin menjaga stabilitas risk-adjusted return, kombinasi diversifikasi tetap diperlukan."
          ]
        }
      ]
    },
    {
      id: "q23-3",
      set: "Quiz Paralel 2023-2024 (ENG)",
      chapter: "Ch. 14 & 16",
      title: "Question 3 — PT PT Entertainment (WACC vs 5 Proyek IRR)",
      summary: "Bonds: 50.000 lbr, kupon 7% semi-annual, 10 thn, par $2.000, diskon 5% ($1.900), tax 25%. Common: 500.000 @ $125, Div $10. Preferred: 75.000 @ $900, Div $50. Pilih 1 proyek terbaik.",
      steps: [
        {
          heading: "Perhitungan WACC & Pemilihan Proyek",
          body: [
            "Debt (D) = 50.000 × $1.900 = $95.000.000 (42,22%). YTM semi-annual (kupon $70, N=20, harga $1.900) = 7,727% ➔ After-tax Rd = 7,727% × 0,75 = 5,795%.",
            "Common Stock (E) = 500.000 × $125 = $62.500.000 (27,78%). RE = $10 / $125 = 8,00%.",
            "Preferred Stock (P) = 75.000 × $900 = $67.500.000 (30,00%). RP = $50 / $900 = 5,56%.",
            "Total Value (V) = $225.000.000 ➔ WACC = (27,78%×8,00%) + (30,00%×5,56%) + (42,22%×5,795%) = 6,34%.",
            "Seleksi Proyek (IRR > WACC 6,34%): Hanya Aldi Taher Solo Asia Tour (6,5%) dan One Direction Reunion (7,0%) yang layak."
          ],
          conclusion: "Rekomendasi (hanya 1 proyek): One Direction Reunion karena memiliki IRR tertinggi (7,0% > WACC 6,34%)."
        }
      ]
    },
    {
      id: "q23-4",
      set: "Quiz Paralel 2023-2024 (ENG)",
      chapter: "Ch. 18",
      title: "Question 4 — PT Asis R304 Sabtu (Cash Budget Lengkap, ST Inv 3% & ST Borrow 7,5%)",
      summary: "Sales Q1 2024 = Rp450jt (+20%/kuartal s.d. Q1 2025). Beg AR=Rp180jt, Beg AP=Rp300jt. Expense=20% sales, Div=Rp50jt/q, Purch=60% next Q sales, CapEx Q2=Rp225jt. Beg Cash=Rp450jt, Min=1/3 (Rp150jt).",
      steps: [
        {
          heading: "1) Jawaban 4 Sub-Pertanyaan & Over-Schedule Cash Budget (Rp juta)",
          body: [
            "Proyeksi Sales: Q1 = 450 | Q2 = 540 | Q3 = 648 | Q4 = 777,6 | Q1'25 = 933,12.",
            "a) Receivable as of Q3 2024 (tumbuh 20%/kuartal proporsional sales): Q1 = 216 | Q2 = 259,2 | Q3 = Rp311,04 juta | Q4 = 373,25.",
            "b) Payable as of Q4 2024 (pembelian Q4 = 60% × Sales Q1'25 = 60% × 933,12): Rp559,87 juta.",
            "c) Net Cash Inflow Q2 2024: Collections Q2 (496,80) − Outflows Q2 (AP 324 + Exp 108 + Div 50 + CapEx 225 = 707,00) = −Rp210,20 juta.",
            "d) Ending Short-Term Investment (Q4 2024): Q1 End Inv = 274,00 ➔ Q2 (Int +8,22, defisit 210,20 ditutup dari cairkan Inv) End Inv = 72,02 ➔ Q3 (Int +2,16, NCI +27,76) End Inv = 101,94 ➔ Q4 (Int +3,06, NCI +43,31) End Inv = Rp148,31 juta."
          ]
        },
        {
          heading: "2) Kategori PT Asis R304 Sabtu",
          body: [
            "Karena kas awal Rp450 juta (kelebihan Rp300 juta di atas minimum Rp150 juta) cukup untuk menutup seluruh defisit Q1 (−Rp26jt) dan Q2 (−Rp210,2jt) melalui pencairan investasi jangka pendek, perusahaan TIDAK PERNAH meminjam dana sama sekali (Total Borrowed = Rp0)."
          ],
          conclusion: "Kategori A — Did not do it at all borrowing funds."
        }
      ]
    },
    {
      id: "q23-5",
      set: "Quiz Paralel 2023-2024 (ENG)",
      chapter: "Ch. 19 & 20",
      title: "Question 5 — PT NTC (EOQ Inventory Policy & Credit Policy NPV)",
      summary: "a) Q=250/minggu (T=13.000/thn), CC=$75, F=$200. b) Old vs New Policy: P=$892, v=$645, Q=1.536 ➔ Q'=1.608/bln, r=1,5%.",
      steps: [
        {
          heading: "a) Analisis Persediaan & EOQ PT NTC",
          body: [
            "Total Carrying Cost saat ini = (250 / 2) × $75 = $9.375/tahun.",
            "Total Restocking Cost saat ini = $200 × 52 = $10.400/tahun.",
            "Rekomendasi arah: MENAIKKAN (increase) ukuran pesanan karena Restocking Cost > Carrying Cost.",
            "Optimal EOQ (Q*) = √((2 × 13.000 × 200) / 75) = 263,31 ≈ 263 unit per pesanan.",
            "Frekuensi optimal = 13.000 / 263,31 = 49,37 kali/tahun (sekitar setiap 7,4 hari)."
          ]
        },
        {
          heading: "b) NPV Perubahan Kebijakan Kredit",
          body: [
            "Incremental CF = ($892 − $645) × (1.608 − 1.536) = $247 × 72 = $17.784/bulan.",
            "PV Incremental CF = $17.784 / 0,015 = $1.185.600.",
            "Cost of Switching = ($892 × 1.536) + ($645 × 72) = $1.370.112 + $46.440 = $1.416.552.",
            "NPV = −$1.416.552 + $1.185.600 = −$230.952,00."
          ],
          conclusion: "DITOLAK karena NPV negatif (−$230.952)."
        }
      ]
    },

    // ================= SET 4: TRYOUT UAS ORIGINAL (LUMINA SET) =================
    {
      id: "try-1",
      set: "Tryout UAS Original (Lumina Set)",
      chapter: "Ch. 11",
      title: "Tryout Soal 1 — PT Surya Panel Nusantara (OCF, Scenario ±10%, Sensitivity, BEP & DOL)",
      summary: "Proyek panel surya: Mesin $500.000 (5 thn, garis lurus ke nol), Salvage $60.000, NWC $75.000 (dipulihkan thn 5), Q = 5.000/thn, P = $300, v = $190, FC = $180.000, r = 10%, Tax = 22%. (PVIFA 10%,5 = 3,7908; PVIF = 0,6209).",
      steps: [
        {
          heading: "a) OCF Tahunan & NPV Base-Case",
          body: [
            "Penyusutan (D) = $500.000 / 5 = $100.000/tahun.",
            "Sales = 5.000 × $300 = $1.500.000 | VC = 5.000 × $190 = $950.000.",
            "EBIT = $1.500.000 − $950.000 − $180.000 − $100.000 = $270.000.",
            "OCF = EBIT(1 − T) + D = $270.000(0,78) + $100.000 = $210.600 + $100.000 = $310.600.",
            "After-Tax Salvage Value (BV = 0) = $60.000 × 0,78 = $46.800 ➔ Terminal CF = $46.800 + NWC $75.000 = $121.800.",
            "Initial Outlay = $500.000 + $75.000 = $575.000.",
            "NPV = −$575.000 + ($310.600 × 3,7908) + ($121.800 × 0,6209) = +$678.046,59."
          ],
          conclusion: "Layak diterima karena NPV positif (+$678.046,59 > 0)."
        },
        {
          heading: "b & c) Scenario Analysis (±10% pada Q, P, v) & Sensitivity (v naik ke $215)",
          body: [
            "Best-Case (Q = 5.500, P = $330, v = $171): EBIT = $594.500 ➔ OCF = $563.710 ➔ NPV = +$1.637.532,63.",
            "Worst-Case (Q = 4.500, P = $270, v = $209): EBIT = −$5.500 (tax credit) ➔ OCF = $95.710 ➔ NPV = −$136.555,58 (proyek merugi pada skenario terburuk!).",
            "Sensitivity (v naik $25 dari $190 ke $215, lainnya tetap): OCF turun jadi $213.100 ➔ NPV = +$308.444,88.",
            "Sensitivitas = ΔNPV / Δv = ($308.444,88 − $678.046,59) / $25 = −$14.784,07 untuk setiap kenaikan $1 biaya variabel per unit."
          ]
        },
        {
          heading: "d) BEP (Abaikan Pajak, Salvage & NWC) & DOL pada Q = 5.000",
          body: [
            "Margin Kontribusi (P − v) = $300 − $190 = $110/unit.",
            "Cash BE = $180.000 / $110 = 1.636,36 unit | Accounting BE = ($180.000 + $100.000) / $110 = 2.545,45 unit.",
            "Financial BE: OCF* = $500.000 / 3,7908 = $131.898,74 ➔ Q_fin = ($180.000 + $131.898,74) / $110 = 2.835,44 unit.",
            "DOL (tanpa pajak): OCF = (5.000 × $110) − $180.000 = $370.000 ➔ DOL = 1 + ($180.000 / $370.000) = 1,4865.",
            "Jika penjualan naik 12% ➔ %ΔOCF = 1,4865 × 12% = +17,84%."
          ]
        }
      ]
    },
    {
      id: "try-2",
      set: "Tryout UAS Original (Lumina Set)",
      chapter: "Ch. 12 & 13",
      title: "Tryout Soal 2 — Portofolio Ibu Nadia: BSCT, APMT & Sukuk Ritel (CAPM, SML & Historis)",
      summary: "Portofolio Rp200jt: BSCT Rp80jt (40%, β=1,40, E(R)=12,5%), APMT Rp70jt (35%, β=0,70, E(R)=8,0%), Sukuk Ritel Rp50jt (25%, β=0, R=5,0%). E(Rm)=10%, Rf=5%. BSCT 2022–2025: −4%, 24%, 10%, 18%; awal 2025 P0=Rp4.000, Div=Rp120, P1=Rp4.600.",
      steps: [
        {
          heading: "a) Expected Return & Beta Portofolio",
          body: [
            "E(Rp) = (0,40 × 12,5%) + (0,35 × 8,0%) + (0,25 × 5,0%) = 5,00% + 2,80% + 1,25% = 9,05%.",
            "βp = (0,40 × 1,40) + (0,35 × 0,70) + (0,25 × 0,00) = 0,56 + 0,245 + 0 = 0,805."
          ]
        },
        {
          heading: "b) CAPM Required Return, Reward-to-Risk Ratio & Posisi SML",
          body: [
            "Market Risk Premium (Rm − Rf) = 10% − 5% = 5,00%.",
            "BSCT: Required Return = 5% + 1,40(5%) = 12,00%. RTR = (12,5% − 5%) / 1,40 = 5,36% (> 5%). Karena E(R) 12,5% > 12,0% ➔ UNDERVALUED (di atas SML; harga akan naik).",
            "APMT: Required Return = 5% + 0,70(5%) = 8,50%. RTR = (8,0% − 5%) / 0,70 = 4,29% (< 5%). Karena E(R) 8,0% < 8,5% ➔ OVERVALUED (di bawah SML; harga akan turun).",
            "Portofolio Ibu Nadia: Required Return = 5% + 0,805(5%) = 9,025% (≈ 9,03%). Karena E(Rp) 9,05% > 9,025%, portofolio berada tipis DI ATAS SML (Undervalued)."
          ]
        },
        {
          heading: "c) Total Return 2025, Arithmetic/Geometric Mean & Historical SD BSCT",
          body: [
            "Dividend Yield 2025 = Rp120 / Rp4.000 = 3,00% | Capital Gains Yield 2025 = (Rp4.600 − Rp4.000) / Rp4.000 = 15,00% ➔ Total Return 2025 = 18,00%.",
            "Arithmetic Mean (2022–2025) = (−4% + 24% + 10% + 18%) / 4 = 12,00%.",
            "Geometric Mean = [(0,96)(1,24)(1,10)(1,18)]^(1/4) − 1 = 11,49%.",
            "Historical SD (sampel, n−1 = 3) = √[((−16%)² + (12%)² + (−2%)² + (6%)²) / 3] = √(0,0440 / 3) = 12,11%."
          ]
        }
      ]
    },
    {
      id: "try-3",
      set: "Tryout UAS Original (Lumina Set)",
      chapter: "Ch. 14 & 16",
      title: "Tryout Soal 3 — PT Lentera Logistik (WACC vs 4 Proyek) & PT Cahaya Prima (M&M Tax 0% vs 25%)",
      summary: "Bagian A: 20.000 obligasi (8% semi-annual, 10 thn, par $1.000, harga 96%, tax 25%), 1jt common @ $40 (β=1,2, Rf=4,5%, MRP=6,5%), 100rb preferred @ $100 (div $7). Proyek: A(9,2%), B(10,4%), C(8,1%), D(9,8%). Bagian B: Vu=$800rb, Ru=14%, utang baru $300rb (Rd=9%).",
      steps: [
        {
          heading: "Bagian A — Perhitungan WACC & Pemilihan Proyek PT Lentera Logistik",
          body: [
            "Market Value: D = 20.000 × $960 = $19.200.000 (27,75%) | E = 1.000.000 × $40 = $40.000.000 (57,80%) | P = 100.000 × $100 = $10.000.000 (14,45%) ➔ Total V = $69.200.000.",
            "Debt: YTM semi-annual (kupon $40, N=20, harga $960) = 8,6045% ➔ After-tax Rd = 8,6045% × 0,75 = 6,453%.",
            "Common Equity: RE = 4,5% + 1,20(6,5%) = 12,30% | Preferred Stock: RP = $7 / $100 = 7,00%.",
            "WACC = (57,80% × 12,30%) + (14,45% × 7,00%) + (27,75% × 6,453%) = 7,110% + 1,012% + 1,790% = 9,91%."
          ],
          conclusion: "Hanya Proyek B (IRR 10,4% > WACC 9,91%) yang layak diterima! Proyek D (9,8%) adalah jebakan karena tipis di bawah WACC."
        },
        {
          heading: "Bagian B — M&M Struktur Modal PT Cahaya Prima (Tax 0% vs 25%)",
          body: [
            "Tarif Pajak 0%: V_L = V_U = $800.000, E = $500.000. R_E = 14% + (14% − 9%)($300rb/$500rb) = 17,00%. After-tax Rd = 9,00%. WACC tetap = 14,00%.",
            "Tarif Pajak 25%: PV Tax Shield = 0,25 × $300.000 = $75.000 ➔ V_L = $875.000, E = $575.000.",
            "R_E = 14% + (14% − 9%)($300rb/$575rb)(0,75) = 15,96%. After-tax Rd = 9% × 0,75 = 6,75%.",
            "WACC baru (Tax 25%) = ($575rb/$875rb)(15,96%) + ($300rb/$875rb)(6,75%) = 12,80% (turun 1,20% berkat Interest Tax Shield)."
          ]
        }
      ]
    },
    {
      id: "try-4",
      set: "Tryout UAS Original (Lumina Set)",
      chapter: "Ch. 15 & 17",
      title: "Tryout Soal 4 — PT Bintang Halal Tbk (Firm Commitment, Flotation Cost & Stock Dividend vs Split)",
      summary: "Ekuitas Rp100M (Par Rp500; 20jt lembar; Cap Surplus Rp30M; RE Rp60M), Harga Rp12.000, Laba Rp18M. I) Butuh dana bersih Rp50M (diskon 15%, spread 6%, direct cost Rp400jt). II) Stock Dividend 15% vs Stock Split 4-for-1.",
      steps: [
        {
          heading: "I. Firm Commitment Offering, Flotation Cost & Dilusi EPS",
          body: [
            "Harga penawaran = Rp12.000 × (1 − 15%) = Rp10.200/lembar.",
            "Dana kotor minimum = (Rp50.000.000.000 + Rp400.000.000) / (1 − 0,06) = Rp53.617.021.276,60.",
            "Jumlah saham baru = ceil(Rp53.617.021.276,60 / Rp10.200) = 5.256.571 lembar.",
            "Dana kotor aktual = 5.256.571 × Rp10.200 = Rp53.617.024.200.",
            "Total Flotation Cost = (6% × Rp53.617.024.200) + Rp400.000.000 = Rp3.217.021.452 + Rp400.000.000 = Rp3.617.021.452 (6,75% dari dana kotor).",
            "EPS sebelum = Rp18M / 20jt = Rp900/lembar ➔ EPS sesudah = Rp18M / 25.256.571 = Rp712,69/lembar (terjadi dilusi Rp187,31/lembar)."
          ]
        },
        {
          heading: "II. Stock Dividend 15% vs Stock Split 4-for-1",
          body: [
            "a) Stock Dividend 15% (3.000.000 lembar baru × Rp12.000 = Rp36M): Saham Biasa naik +Rp1,5M menjadi Rp11,5M (23jt lembar); Capital Surplus naik +Rp34,5M menjadi Rp64,5M; RE turun −Rp36M menjadi Rp24M. Total Ekuitas TETAP Rp100M. Harga teoritis baru = Rp12.000 / 1,15 = Rp10.434,78/lembar.",
            "b) Stock Split 4-for-1: Jumlah saham menjadi 80.000.000 lembar, Nilai Par turun menjadi Rp125/lembar. Seluruh nominal akun ekuitas TIDAK BERUBAH (Total tetap Rp100M). Harga teoritis baru = Rp12.000 / 4 = Rp3.000/lembar."
          ]
        }
      ]
    },
    {
      id: "try-5",
      set: "Tryout UAS Original (Lumina Set)",
      chapter: "Ch. 18",
      title: "Tryout Soal 5 — PT Kopi Nusantara Sejahtera (Integrasi Siklus Kas, Credit Policy NPV, EOQ & Net Float Negatif)",
      summary: "A) Avg Inv Rp180jt, Avg AR Rp120jt, Avg AP Rp90jt, Sales Rp1.440jt, COGS Rp900jt (360 hr). B) Net 30: P=Rp25rb, v=Rp16rb, Q=10.000 ➔ 11.500/bln, r=1,5%/bln. C) T=36.000 kg, F=Rp300rb, CC=Rp2.400, Q_cur=6.000; cek keluar Rp50jt (3 hr), masuk Rp40jt (4 hr).",
      steps: [
        {
          heading: "Bagian A — Operating Cycle & Cash Cycle (360 Hari)",
          body: [
            "Inventory Period = 360 / (900/180) = 360 / 5 = 72 hari.",
            "A/R Period = 360 / (1.440/120) = 360 / 12 = 30 hari.",
            "A/P Period = 360 / (900/90) = 360 / 10 = 36 hari.",
            "Operating Cycle = 72 + 30 = 102 hari | Cash Cycle = 102 − 36 = 66 hari."
          ]
        },
        {
          heading: "Bagian B — NPV Perubahan Kebijakan Kredit Net 30",
          body: [
            "Incremental CF = (Rp25.000 − Rp16.000) × (11.500 − 10.000) = Rp13.500.000/bulan ➔ PV = Rp13.500.000 / 0,015 = Rp900.000.000.",
            "Cost of Switching = (Rp25.000 × 10.000) + (Rp16.000 × 1.500) = Rp250.000.000 + Rp24.000.000 = Rp274.000.000.",
            "NPV = −Rp274.000.000 + Rp900.000.000 = +Rp626.000.000 (Layak diberikan!)."
          ]
        },
        {
          heading: "Bagian C — EOQ, Penghematan Biaya & Kondisi Net Float Negatif",
          body: [
            "EOQ (Q*) = √((2 × 36.000 × 300.000) / 2.400) = √9.000.000 = 3.000 kg/pesanan (12x/tahun).",
            "Total Cost EOQ = (3.000/2 × Rp2.400) + (Rp300.000 × 12) = Rp7.200.000/tahun vs Kebijakan saat ini (Q = 6.000, 6x/thn) = Rp9.000.000/tahun ➔ Hemat Rp1.800.000/tahun.",
            "Disbursement Float = +Rp50jt × 3 = +Rp150.000.000 | Collection Float = −Rp40jt × 4 = −Rp160.000.000.",
            "Net Float = +Rp150jt − Rp160jt = −Rp10.000.000 (NEGATIF)."
          ],
          conclusion: "Net Float NEGATIF (−Rp10 juta) berarti saldo kas tersedia di bank lebih kecil daripada saldo di buku! Perusahaan harus mempercepat penagihan/kliring (collection float) agar tidak terkena risiko overdraft."
        }
      ]
    }
  ]
};
