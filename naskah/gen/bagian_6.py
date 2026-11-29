from base import S, L

# Bagian 6 — Rangkaian listrik (13.4–13.8). Ditulis Claude dari buku
# (Contoh 13.20, 13.22–13.25, 13.29, 13.32–13.36, 13.39); angka dicek di naskah/AUDIT.md.

SCENES = [
S("emf", "Ggl dan hambatan dalam", "build", [
    L("Arus tidak bisa terus mengalir sendiri. Muatan yang sudah turun potensial harus diangkat kembali, seperti pompa yang menaikkan air ke menara. Pompa listrik itu disebut sumber ggl.", ["sumber ggl"]),  # visual: lingkar air: pompa menaikkan air, air turun lewat kincir; silang-pudar ke baterai dan lampu
    L("Ggl, epsilon, adalah energi yang diberikan sumber untuk setiap coulomb muatan yang melewatinya. Pada baterai, energinya berasal dari reaksi kimia.", ["setiap coulomb"]),  # visual: muatan naik di dalam baterai, mendapat energi jingga; kartu ε = W/q
    L("Baterai nyata punya hambatan dalam r. Saat arus mengalir, sebagian tegangan hilang di dalam baterai sendiri. Tegangan jepitnya epsilon dikurangi I kali r.", ["hambatan dalam"]),  # visual: baterai digambar sebagai ε ideal + resistor kecil r; kartu V = ε − Ir
    L("Baterai satu setengah volt berhambatan dalam setengah ohm menyalakan lampu dua setengah ohm. Arusnya nol koma lima ampere, dan lampu hanya mendapat satu koma dua lima volt.", ["satu koma dua lima volt"]),  # visual: I = 1,5/(2,5 + 0,50) = 0,50 A; V = 1,25 V
    L("Seperenam ggl hilang menjadi kalor di dalam baterai. Baterai tua terasa lemah terutama karena hambatan dalamnya membesar, bukan karena ggl-nya turun.", ["hambatan dalamnya membesar"], 1.0),  # visual: r baterai tua membengkak, lampu meredup
], part=6),
S("series", "Seri dan paralel", "build", [
    L("Hambatan bisa disusun dengan dua cara dasar. Pada susunan seri, arus melewati semua hambatan satu per satu, sehingga arusnya sama di mana-mana.", ["arusnya sama"]),  # visual: tiga resistor berderet; partikel arus mengalir berurutan dengan laju sama
    L("Tegangannya terbagi, dan hambatan pengganti adalah jumlah semuanya. Dua, tiga, dan lima ohm pada dua puluh volt memberi arus dua ampere, dengan tegangan empat, enam, dan sepuluh volt.", ["Tegangannya terbagi"]),  # visual: R = 10 Ω, I = 2,0 A; batang tegangan 4 + 6 + 10 = 20 V
    L("Pada susunan paralel, setiap cabang mendapat tegangan yang sama, dan arusnya terbagi. Kebalikan hambatan pengganti adalah jumlah kebalikan tiap cabang.", ["tegangan yang sama"]),  # visual: dua cabang bercabang dari satu simpul; kartu 1/R = 1/R₁ + 1/R₂
    L("Enam dan dua belas ohm paralel pada dua belas volt memberi hambatan pengganti empat ohm. Cabang enam ohm dialiri dua ampere, cabang dua belas ohm satu ampere.", ["empat ohm"]),  # visual: R = 4,0 Ω; partikel lebih banyak ke cabang 6 Ω (2 A) daripada 12 Ω (1 A)
    L("Arus lebih banyak memilih jalan yang mudah, tetapi tidak seluruhnya. Hambatan pengganti paralel selalu lebih kecil daripada cabang terkecilnya.", ["memilih jalan yang mudah"]),  # visual: aliran terbagi tak sama
    L("Itulah sebabnya lampu rumah dipasang paralel. Dua lampu enam puluh watt yang diseri pada dua ratus dua puluh volt hanya menyala lima belas watt masing-masing, redup sekali.", ["lima belas watt"], 1.0),  # visual: dua lampu seri redup (15 W) vs paralel terang (60 W)
], part=6),
S("kirchhoff", "Hukum Kirchhoff", "tension", [
    L("Tidak semua rangkaian bisa disederhanakan menjadi seri dan paralel. Untuk itu ada dua hukum Kirchhoff, dan keduanya hanyalah hukum kekekalan.", ["hukum kekekalan"]),  # visual: rangkaian dua simpal dengan dua baterai; tanda tanya pada tiap cabang
    L("Hukum pertama, hukum titik cabang: arus yang masuk sama dengan arus yang keluar. Muatan tidak menumpuk dan tidak hilang.", ["titik cabang"]),  # visual: simpul dengan panah masuk I₁ + I₂ dan keluar I₃
    L("Hukum kedua, hukum simpal: mengelilingi satu simpal tertutup, jumlah perubahan potensial nol. Energi per muatan kembali ke nilai semula, seperti berjalan memutar kembali ke titik awal.", ["hukum simpal"]),  # visual: titik berjalan mengelilingi simpal; grafik potensial naik di baterai, turun di resistor, kembali ke nol
    L("Contoh: baterai dua belas volt dan enam volt, dengan hambatan dua, tiga, dan empat ohm, kedua kutub positif di atas.", ["dua belas volt dan enam volt"]),  # visual: rangkaian dua simpal; ε₁ = 12 V, R₁ = 2 Ω kiri; R₃ = 4 Ω tengah; ε₂ = 6 V, R₂ = 3 Ω kanan
    L("Tebak arah tiap arus, tulis satu persamaan titik cabang dan dua persamaan simpal. Simpal kiri: dua belas dikurangi dua I satu dikurangi empat I tiga sama dengan nol.", ["Tebak arah"]),  # visual: I₁ + I₂ = I₃; 12 − 2I₁ − 4I₃ = 0; 6 − 3I₂ − 4I₃ = 0 muncul berurutan
    L("Hasilnya: arus tengah satu koma delapan lima ampere, arus kiri dua koma tiga satu ampere, dan arus kanan minus nol koma empat enam ampere.", ["minus nol koma empat enam"]),  # visual: I₃ = 1,85 A, I₁ = 2,31 A, I₂ = −0,46 A
    L("Tanda minus bukan kesalahan. Artinya arus kanan mengalir berlawanan dengan tebakan kita, masuk ke kutub positif baterai enam volt. Baterai kecil itu sedang diisi oleh baterai besar.", ["Tanda minus bukan kesalahan"], 1.0),  # visual: panah I₂ berbalik arah; baterai 6 V menunjukkan ikon mengisi
], part=6),
S("meters", "Alat ukur listrik", "build", [
    L("Untuk mengukur arus, amperemeter dipasang seri, sehingga hambatannya harus sangat kecil. Untuk mengukur tegangan, voltmeter dipasang paralel, sehingga hambatannya harus sangat besar.", ["dipasang seri"]),  # visual: rangkaian dengan amperemeter seri (A) dan voltmeter paralel (V)
    L("Alat ukur selalu sedikit mengganggu. Dua hambatan seratus kiloohm pada sepuluh volt masing-masing mendapat lima volt. Voltmeter seratus kiloohm yang dipasang malah membaca tiga koma tiga tiga volt.", ["sedikit mengganggu"]),  # visual: tanpa voltmeter 5,00 V; dengan voltmeter 100 ∥ 100 = 50 kΩ → 3,33 V
    L("Jembatan Wheatstone mengukur hambatan dengan membandingkan. Saat jembatan seimbang dan galvanometer menunjuk nol, hambatan yang dicari sama dengan R dua kali R tiga dibagi R satu.", ["Jembatan Wheatstone"]),  # visual: jembatan berbentuk belah ketupat; jarum galvanometer bergerak ke nol; Rx = R₂R₃/R₁ = 250×40/100 = 100 Ω
    L("Potensiometer membandingkan ggl dua sel tanpa menarik arus sama sekali. Ini penting di elektrokimia, karena begitu arus mengalir, tegangan sel menyimpang dari nilai kesetimbangannya.", ["tanpa menarik arus"], 1.0),  # visual: kawat potensiometer dengan kontak geser; ε_x = 1,018 × 72,5/50,9 = 1,450 V
], part=6),
S("rc", "Rangkaian RC", "wonder", [
    L("Pasang kapasitor kosong seri dengan hambatan pada baterai. Mula-mula kapasitor belum bertegangan, jadi seluruh tegangan baterai jatuh pada hambatan dan arus paling besar.", ["arus paling besar"]),  # visual: rangkaian RC; saklar menutup; arus awal besar
    L("Makin banyak muatan terkumpul, makin besar tegangan kapasitor yang melawan baterai, dan arus makin kecil. Kapasitor terisi cepat di awal, lalu makin lambat.", ["makin lambat"]),  # visual: kurva V_C(t) naik melengkung mendekati 12 V; kurva I(t) turun
    L("Kecepatannya diatur tetapan waktu, tau, sama dengan R kali C. Setelah satu tau, kapasitor sudah terisi enam puluh tiga persen. Setelah lima tau, praktis penuh.", ["enam puluh tiga persen"]),  # visual: kartu τ = RC; garis 63% pada t = τ; lima tanda τ di sumbu waktu
    L("Kapasitor seratus mikrofarad melalui sepuluh kiloohm memberi tau satu detik. Setelah dua detik, tegangannya sepuluh koma empat volt dari dua belas volt, dan arusnya turun dari satu koma dua menjadi nol koma satu enam miliampere.", ["tau satu detik"]),  # visual: V_C = 12(1 − e^−2) = 10,4 V; I = 1,2 e^−2 = 0,16 mA
    L("Saat dikosongkan, tegangannya meluruh dengan tetapan waktu yang sama. Membran sel saraf juga rangkaian RC, dengan tau sekitar sepuluh milidetik, yang menentukan seberapa cepat sinyal saraf bisa naik turun.", ["sepuluh milidetik"], 1.0),  # visual: kurva peluruhan; lalu membran sel sebagai kapasitor + resistor bocor, τ = 1,0 × 1,0e-2 = 10 ms
], part=6),
]
