from base import S, L

# Bagian 5 — Arus, hambatan, dan daya (13.1–13.3). Ditulis Claude dari buku
# (Contoh 13.1–13.6, 13.9–13.11, 13.12, 13.15, 13.18); angka dicek di naskah/AUDIT.md.

SCENES = [
S("current", "Arus listrik", "wonder", [
    L("Sejauh ini muatan kita diam. Begitu muatan dibiarkan mengalir, lahirlah arus listrik.", ["arus listrik"]),  # visual: muatan statis di latar mulai bergerak menjadi aliran toska sepanjang kawat
    L("Arus adalah banyaknya muatan yang melewati suatu penampang tiap detik. Satuannya ampere: satu coulomb per detik.", ["satu coulomb per detik"]),  # visual: penampang kawat dengan penghitung muatan; kartu I = ΔQ/Δt, 1 A = 1 C/s
    L("Arus satu ampere berarti sekitar enam miliar miliar elektron tiap detik, tetapi itu baru sepersepuluh ribu mol. Satu mol elektron butuh dua puluh tujuh jam.", ["dua puluh tujuh jam"]),  # visual: 1/1,602e-19 = 6,2e18 elektron/s; 96485 s ≈ 27 jam
    L("Menurut perjanjian, arah arus adalah arah gerak muatan positif. Di dalam logam, pembawanya elektron yang negatif, jadi elektron bergerak berlawanan dengan arah arus.", ["berlawanan dengan arah arus"], 1.0),  # visual: panah arus toska ke kanan; elektron biru bergerak ke kiri
    L("Di dalam larutan, ion positif bergerak searah arus dan ion negatif berlawanan. Karena tanda muatannya juga berlawanan, keduanya menyumbang arus ke arah yang sama.", ["keduanya menyumbang arus"]),  # visual: larutan antara dua elektrode; Na⁺ hijau ke kanan, Cl⁻ ke kiri, panah arus satu arah
    L("Contoh: baterai ponsel tiga ribu miliampere jam. Berapa mol elektron yang dialirkannya? Mol dari muatan dibagi F, jadi kita butuh muatan dalam coulomb. Ubah dulu: tiga ampere kali tiga ribu enam ratus detik, sepuluh ribu delapan puluh coulomb, sekitar nol koma satu satu mol.", ["Ubah dulu"], 1.0),  # visual: peta: mol? ← Q (C), F ← 3000 mA·h → 3,000 A × 3600 s; 1,08e4 C ÷ 96485 = 0,112 mol
], part=5),
S("drift", "Kelajuan hanyut", "tension", [
    L("Seberapa cepat elektron bergerak di dalam kawat? Arus sama dengan n kali q kali kelajuan hanyut kali luas penampang.", ["kelajuan hanyut"]),  # visual: potongan kawat; kartu I = n q v_d A
    L("Contoh: kawat tembaga satu milimeter persegi berarus satu ampere. Balik rumusnya untuk v: I dibagi n e A. Rapat elektron bebas tembaga delapan koma empat tujuh kali sepuluh pangkat dua puluh delapan per meter kubik, dan luas harus dalam meter persegi, sepuluh pangkat minus enam. Hasilnya sekitar tujuh kali sepuluh pangkat minus lima meter per detik.", ["Balik rumusnya untuk v"]),  # visual: peta: v_d? ← I, n, e, A(m²); 1 mm² = 1e-6 m²; v_d = 7,4e-5 m/s
    L("Untuk menempuh satu meter kawat, elektron perlu hampir empat jam. Lebih lambat daripada siput.", ["hampir empat jam"]),  # visual: siput dan elektron berlomba di penggaris 1 m; jam berputar 4 jam
    L("Lalu mengapa lampu menyala seketika saat saklar ditekan? Karena kawat sudah penuh elektron. Begitu medan terpasang, semua elektron di sepanjang kawat mulai hanyut bersamaan, seperti air di pipa yang sudah penuh.", ["sudah penuh"]),  # visual: pipa penuh air; keran dibuka, air langsung keluar di ujung; sinyal medan merambat cepat
    L("Sebenarnya elektron bergerak acak dengan sangat cepat, sekitar sejuta meter per detik. Medan hanya menambahkan hanyutan kecil di atas gerak acak itu.", ["hanyutan kecil"], 1.0),  # visual: elektron zigzag cepat; jejak rata-rata bergeser pelan ke kiri
], part=5),
S("ohm", "Hukum Ohm", "build", [
    L("Arus mengalir karena ada beda potensial. Perbandingan tegangan terhadap arus disebut hambatan, R sama dengan V per I, dalam ohm.", ["hambatan"]),  # visual: kawat dengan voltmeter; kartu R = V/I, 1 Ω = 1 V/A
    L("Ohm menemukan bahwa pada logam bersuhu tetap, hambatan tidak bergantung pada tegangan. Arus berbanding lurus dengan tegangan. Itulah hukum Ohm.", ["hukum Ohm"]),  # visual: grafik I–V garis lurus melalui titik asal tergambar
    L("Hukum Ohm bukan hukum alam yang mendasar, melainkan sifat bahan tertentu. Lampu pijar, dioda, dan larutan elektrolit pada tegangan rendah tidak mematuhinya.", ["sifat bahan tertentu"], 1.0),  # visual: tiga kurva I–V: lurus (ohmik), melengkung (lampu), pintu satu arah (dioda)
], part=5),
S("resistivity", "Hambat jenis dan suhu", "build", [
    L("Hambatan kawat bergantung pada bahan dan bentuknya: R sama dengan rho kali panjang dibagi luas penampang. Rho adalah hambat jenis, sidik jari bahan.", ["hambat jenis"]),  # visual: kartu R = ρL/A; kawat memanjang → R naik, menebal → R turun
    L("Contoh: kawat tembaga sepuluh meter, penampang satu milimeter persegi. Rho tembaga satu koma enam delapan kali sepuluh pangkat minus delapan ohm meter, jadi luasnya juga harus dalam meter persegi. Hambatannya sekitar nol koma satu tujuh ohm.", ["luasnya juga harus dalam meter persegi"]),  # visual: R = ρL/A = 1,68e-8 × 10 / 1e-6 = 0,17 Ω
    L("Bila kawat ditarik sehingga panjangnya dua kali, penampangnya menjadi setengah karena volumenya tetap. Hambatannya menjadi empat kali.", ["empat kali"]),  # visual: kawat ditarik; L ×2, A ÷2, R ×4
    L("Hambatan logam naik bila suhu naik. Termometer platina memanfaatkannya: seratus ohm pada nol derajat, seratus tiga puluh delapan koma lima ohm dalam penangas, berarti suhunya sekitar sembilan puluh delapan derajat Celsius.", ["Termometer platina"], 1.0),  # visual: T = (138,5/100 − 1)/0,00392 = 98 °C
], part=5),
S("microR", "Gambaran mikroskopik hambatan", "wonder", [
    L("Mengapa ada hambatan? Di antara dua tumbukan, elektron dipercepat medan. Tumbukan mengacak arahnya kembali, sehingga ia tidak pernah melaju terlalu jauh.", ["Tumbukan mengacak"]),  # visual: elektron dipercepat lalu menabrak, berulang; grafik kecepatan gigi gergaji
    L("Dari hambat jenis tembaga, waktu rata-rata antartumbukan sekitar dua koma lima kali sepuluh pangkat minus empat belas detik. Dalam waktu itu elektron menempuh tiga puluh sembilan nanometer, melewati sekitar seratus lima puluh atom tanpa menabrak.", ["seratus lima puluh atom"]),  # visual: τ = m/(ne²ρ) = 2,5e-14 s; ℓ = 39 nm; elektron melintas di antara deretan ion kisi
    L("Menurut fisika klasik itu mustahil. Jawabannya kuantum: elektron adalah gelombang, dan gelombang merambat tanpa terhambur melalui kisi yang teratur sempurna. Yang menghamburkannya hanya ketidakteraturan, seperti getaran kisi dan pengotor.", ["elektron adalah gelombang"], 1.0),  # visual: elektron berubah menjadi gelombang yang melintas mulus di kisi; ion yang bergetar menghamburkan
], part=5),
S("power", "Energi dan daya listrik", "bright", [
    L("Muatan Q yang turun melalui beda potensial V melepaskan energi Q kali V. Tiap detik, energinya I kali V. Itulah daya listrik, dalam watt.", ["daya listrik"]),  # visual: muatan menuruni "bukit" potensial, memancarkan energi jingga; kartu P = IV
    L("Untuk hambatan, daya juga bisa ditulis I kuadrat R atau V kuadrat per R. Energinya berubah menjadi kalor di dalam hambatan.", ["I kuadrat R"]),  # visual: kartu P = I²R = V²/R; resistor berpendar merah muda
    L("Lampu enam puluh watt pada dua ratus dua puluh volt dialiri arus nol koma dua tujuh ampere, dengan hambatan sekitar delapan ratus tujuh ohm saat menyala.", ["delapan ratus tujuh ohm"]),  # visual: I = 60/220 = 0,27 A; R = 220²/60 = 807 Ω
    L("Mengapa listrik dikirim dengan tegangan tinggi? Ditanya kalor yang hilang di kabel dua ohm saat mengirim seratus kilowatt. Kalor di kabel adalah I kuadrat R, jadi kita butuh arus, dan arus adalah daya dibagi tegangan.", ["kita butuh arus"]),  # visual: peta: rugi? ← I, R ← I = P/V
    L("Pada dua ratus dua puluh volt, arusnya empat ratus lima puluh lima ampere dan kalornya empat ratus tiga belas kilowatt, lebih besar dari yang dikirim. Pada dua puluh kilovolt, arusnya lima ampere dan kalornya tinggal lima puluh watt.", ["lima puluh watt"], 1.0),  # visual: 220 V: I = 455 A, rugi 413 kW; 20 kV: I = 5 A, rugi 50 W; menara transmisi
], part=5),
S("body", "Listrik dan tubuh", "tension", [
    L("Yang berbahaya bagi tubuh adalah arusnya, bukan tegangannya. Arus puluhan miliampere yang melintasi dada sudah dapat mengacaukan irama jantung.", ["arusnya, bukan tegangannya"]),  # visual: siluet tubuh, jalur arus tangan ke tangan melintasi jantung
    L("Hambatan tubuh antara kedua tangan sekitar seratus kiloohm bila kulit kering. Menyentuh dua ratus dua puluh volt menghasilkan sekitar dua miliampere, terasa menyengat.", ["kulit kering"]),  # visual: I = 220/100000 = 2,2 mA; indikator hijau
    L("Bila kulit basah, hambatannya turun menjadi sekitar seribu lima ratus ohm, dan arusnya melonjak menjadi seratus lima puluh miliampere. Jangan sentuh alat listrik dengan tangan basah.", ["tangan basah"], 1.0),  # visual: I = 220/1500 = 150 mA; indikator merah berkedip
], part=5),
]
