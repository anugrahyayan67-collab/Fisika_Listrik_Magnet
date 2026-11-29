from base import S, L

# Bagian 5 — Arus, hambatan, dan daya (13.1–13.3). Ditulis Claude dari buku
# (Contoh 13.1–13.6, 13.9–13.11, 13.12, 13.15, 13.18); angka dicek di naskah/AUDIT.md.

SCENES = [
S("current", "Arus listrik", "wonder", [
    L("Sejauh ini muatan kita diam. Begitu muatan dibiarkan mengalir, lahirlah arus listrik, dan dari sanalah lampu, baterai, dan elektrolisis bekerja.", ["arus listrik"]),  # visual: muatan statis di latar mulai bergerak menjadi aliran toska sepanjang kawat
    L("Arus adalah banyaknya muatan yang melewati suatu penampang tiap detik. Satuannya ampere: satu coulomb per detik.", ["satu coulomb per detik"]),  # visual: penampang kawat dengan penghitung muatan; kartu I = ΔQ/Δt, 1 A = 1 C/s
    L("Arus satu ampere berarti sekitar enam miliar miliar elektron melewati penampang setiap detik. Tetapi itu baru sepersepuluh ribu mol: perlu dua puluh tujuh jam untuk mengalirkan satu mol elektron.", ["dua puluh tujuh jam"]),  # visual: 1/1,602e-19 = 6,2e18 elektron/s; 96485 s ≈ 27 jam
    L("Menurut perjanjian, arah arus adalah arah gerak muatan positif. Di dalam logam, pembawanya elektron yang negatif, jadi elektron bergerak berlawanan dengan arah arus.", ["berlawanan dengan arah arus"], 1.0),  # visual: panah arus toska ke kanan; elektron biru bergerak ke kiri
    L("Di dalam larutan, ion positif bergerak searah arus dan ion negatif berlawanan. Karena tanda muatannya juga berlawanan, keduanya menyumbang arus ke arah yang sama.", ["keduanya menyumbang arus"]),  # visual: larutan antara dua elektrode; Na⁺ hijau ke kanan, Cl⁻ ke kiri, panah arus satu arah
    L("Kapasitas baterai ponsel tiga ribu miliampere jam adalah muatan sepuluh ribu delapan puluh coulomb, sekitar nol koma satu satu mol elektron. Baterai adalah reaktor kimia yang hasilnya dihitung dalam coulomb.", ["reaktor kimia"], 1.0),  # visual: 3,000 A × 3600 s = 1,08e4 C; ÷ 96485 = 0,112 mol
], part=5),
S("drift", "Kelajuan hanyut", "tension", [
    L("Seberapa cepat elektron bergerak di dalam kawat? Arus sama dengan n kali q kali kelajuan hanyut kali luas penampang.", ["kelajuan hanyut"]),  # visual: potongan kawat; kartu I = n q v_d A
    L("Untuk kawat tembaga satu milimeter persegi berarus satu ampere, kelajuan hanyutnya hanya sekitar tujuh kali sepuluh pangkat minus lima meter per detik, kurang dari sepersepuluh milimeter per detik.", ["sepersepuluh milimeter per detik"]),  # visual: v_d = 1/(8,47e28 × 1,602e-19 × 1e-6) = 7,4e-5 m/s
    L("Untuk menempuh satu meter kawat, elektron perlu hampir empat jam. Lebih lambat daripada siput.", ["hampir empat jam"]),  # visual: siput dan elektron berlomba di penggaris 1 m; jam berputar 4 jam
    L("Lalu mengapa lampu menyala seketika saat saklar ditekan? Karena kawat sudah penuh elektron. Begitu medan terpasang, semua elektron di sepanjang kawat mulai hanyut bersamaan, seperti air di pipa yang sudah penuh.", ["sudah penuh"]),  # visual: pipa penuh air; keran dibuka, air langsung keluar di ujung; sinyal medan merambat cepat
    L("Sebenarnya elektron bergerak acak dengan sangat cepat, sekitar sejuta meter per detik. Medan hanya menambahkan hanyutan kecil di atas gerak acak itu.", ["hanyutan kecil"], 1.0),  # visual: elektron zigzag cepat; jejak rata-rata bergeser pelan ke kiri
], part=5),
S("ohm", "Hukum Ohm", "build", [
    L("Arus mengalir karena ada beda potensial. Perbandingan tegangan terhadap arus disebut hambatan, R sama dengan V per I, dalam ohm.", ["hambatan"]),  # visual: kawat dengan voltmeter; kartu R = V/I, 1 Ω = 1 V/A
    L("Ohm menemukan bahwa pada logam bersuhu tetap, hambatan tidak bergantung pada tegangan. Arus berbanding lurus dengan tegangan. Itulah hukum Ohm.", ["hukum Ohm"]),  # visual: grafik I–V garis lurus melalui titik asal tergambar
    L("Contohnya, tegangan dua belas volt pada hambatan empat ohm menghasilkan arus tiga ampere.", ["tiga ampere"]),  # visual: I = 12/4,0 = 3,0 A
    L("Hukum Ohm bukan hukum alam yang mendasar, melainkan sifat bahan tertentu. Lampu pijar, dioda, dan larutan elektrolit pada tegangan rendah tidak mematuhinya.", ["sifat bahan tertentu"], 1.0),  # visual: tiga kurva I–V: lurus (ohmik), melengkung (lampu), pintu satu arah (dioda)
], part=5),
S("resistivity", "Hambat jenis dan suhu", "build", [
    L("Hambatan kawat bergantung pada bahan dan bentuknya: R sama dengan rho kali panjang dibagi luas penampang. Rho adalah hambat jenis, sidik jari bahan.", ["hambat jenis"]),  # visual: kartu R = ρL/A; kawat memanjang → R naik, menebal → R turun
    L("Kawat tembaga sepuluh meter dengan penampang satu milimeter persegi berhambatan sekitar nol koma satu tujuh ohm. Pada arus sepuluh ampere, tegangannya turun satu koma tujuh volt.", ["nol koma satu tujuh ohm"]),  # visual: R = 1,68e-8 × 10 / 1e-6 = 0,17 Ω; V = 1,7 V
    L("Bila kawat ditarik sehingga panjangnya dua kali, penampangnya menjadi setengah karena volumenya tetap. Hambatannya menjadi empat kali.", ["empat kali"]),  # visual: kawat ditarik; L ×2, A ÷2, R ×4
    L("Hambatan logam naik bila suhu naik. Termometer platina memanfaatkannya: seratus ohm pada nol derajat, seratus tiga puluh delapan koma lima ohm dalam penangas, berarti suhunya sekitar sembilan puluh delapan derajat Celsius.", ["Termometer platina"], 1.0),  # visual: T = (138,5/100 − 1)/0,00392 = 98 °C
], part=5),
S("microR", "Gambaran mikroskopik hambatan", "wonder", [
    L("Mengapa ada hambatan? Di antara dua tumbukan, elektron dipercepat medan. Tumbukan mengacak arahnya kembali, sehingga ia tidak pernah melaju terlalu jauh.", ["Tumbukan mengacak"]),  # visual: elektron dipercepat lalu menabrak, berulang; grafik kecepatan gigi gergaji
    L("Dari hambat jenis tembaga, waktu rata-rata antartumbukan sekitar dua koma lima kali sepuluh pangkat minus empat belas detik.", ["waktu rata-rata antartumbukan"]),  # visual: τ = m/(ne²ρ) = 2,5e-14 s
    L("Dalam waktu itu elektron menempuh tiga puluh sembilan nanometer, melewati sekitar seratus lima puluh atom tanpa menabrak.", ["seratus lima puluh atom"]),  # visual: ℓ = 1,57e6 × 2,5e-14 = 39 nm; elektron melintas di antara deretan ion kisi
    L("Menurut fisika klasik itu mustahil. Jawabannya kuantum: elektron adalah gelombang, dan gelombang merambat tanpa terhambur melalui kisi yang teratur sempurna. Yang menghamburkannya hanya ketidakteraturan, seperti getaran kisi dan pengotor.", ["elektron adalah gelombang"], 1.0),  # visual: elektron berubah menjadi gelombang yang melintas mulus di kisi; ion yang bergetar menghamburkan
], part=5),
S("power", "Energi dan daya listrik", "bright", [
    L("Muatan Q yang turun melalui beda potensial V melepaskan energi Q kali V. Tiap detik, energinya I kali V. Itulah daya listrik, dalam watt.", ["daya listrik"]),  # visual: muatan menuruni "bukit" potensial, memancarkan energi jingga; kartu P = IV
    L("Untuk hambatan, daya juga bisa ditulis I kuadrat R atau V kuadrat per R. Energinya berubah menjadi kalor di dalam hambatan.", ["I kuadrat R"]),  # visual: kartu P = I²R = V²/R; resistor berpendar merah muda
    L("Lampu enam puluh watt pada dua ratus dua puluh volt dialiri arus nol koma dua tujuh ampere, dengan hambatan sekitar delapan ratus tujuh ohm saat menyala.", ["delapan ratus tujuh ohm"]),  # visual: I = 60/220 = 0,27 A; R = 220²/60 = 807 Ω
    L("Mengapa listrik dikirim dengan tegangan tinggi? Daya seratus kilowatt melalui kabel dua ohm pada dua ratus dua puluh volt membutuhkan arus empat ratus lima puluh lima ampere. Kalor yang hilang di kabel empat ratus tiga belas kilowatt, lebih besar daripada daya yang dikirim.", ["tegangan tinggi"]),  # visual: I = 455 A; rugi I²R = 413 kW; kabel membara
    L("Pada dua puluh kilovolt, arusnya hanya lima ampere dan kalor yang hilang tinggal lima puluh watt. Rugi sebanding dengan kuadrat arus, maka tegangan dinaikkan agar arus kecil.", ["kuadrat arus"], 1.0),  # visual: I = 5 A, rugi 50 W; menara transmisi bertegangan tinggi
], part=5),
S("body", "Listrik dan tubuh", "tension", [
    L("Yang berbahaya bagi tubuh adalah arusnya, bukan tegangannya. Arus puluhan miliampere yang melintasi dada sudah dapat mengacaukan irama jantung.", ["arusnya, bukan tegangannya"]),  # visual: siluet tubuh, jalur arus tangan ke tangan melintasi jantung
    L("Hambatan tubuh antara kedua tangan sekitar seratus kiloohm bila kulit kering. Menyentuh dua ratus dua puluh volt menghasilkan sekitar dua miliampere, terasa menyengat.", ["kulit kering"]),  # visual: I = 220/100000 = 2,2 mA; indikator hijau
    L("Bila kulit basah, hambatannya turun menjadi sekitar seribu lima ratus ohm, dan arusnya melonjak menjadi seratus lima puluh miliampere. Itulah sebabnya alat listrik tidak boleh disentuh dengan tangan basah.", ["tangan basah"], 1.0),  # visual: I = 220/1500 = 150 mA; indikator merah berkedip
], part=5),
]
