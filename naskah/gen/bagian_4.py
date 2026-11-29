from base import S, L

# Bagian 4 — Listrik di dalam molekul dan larutan (12.9, 12.11). Ditulis Claude dari buku
# (Contoh 12.43–12.47, 12.51–12.53); angka dicek di naskah/AUDIT.md.

SCENES = [
S("polar", "Ikatan polar dan momen dipol", "wonder", [
    L("Semua alat sudah terkumpul. Sekarang kita pakai untuk menjawab pertanyaan kimia.", ["pertanyaan kimia"]),  # visual: ikon-ikon bagian 1–3 berkumpul lalu menyatu menjadi molekul H–Cl
    L("Dalam ikatan antara dua atom yang berbeda, elektron lebih tertarik ke atom yang lebih elektronegatif. Atom itu mendapat muatan parsial negatif, pasangannya muatan parsial positif.", ["muatan parsial"]),  # visual: awan elektron H–Cl bergeser ke Cl; label δ+ dan δ−
    L("Momen dipolnya delta kali e kali panjang ikatan. Jadi dari momen dipol yang terukur, kita bisa menghitung seberapa besar muatan yang benar-benar bergeser.", ["benar-benar bergeser"]),  # visual: kartu p = δ·e·d
    L("Contoh: hidrogen klorida bermomen dipol satu koma nol delapan debye dengan panjang ikatan seratus dua puluh tujuh pikometer. Ditanya delta. Balik rumusnya: delta sama dengan p per e d. Satuan dulu: debye ke coulomb meter, pikometer ke meter. Hasilnya sekitar nol koma satu delapan.", ["Balik rumusnya"]),  # visual: peta: δ? ← p (C·m), e, d (m); 1,08 D → 3,60e-30 C·m; 127 pm → 1,27e-10 m; δ = 0,18
    L("Artinya ikatan H Cl hanya delapan belas persen ionik. Ia kovalen polar. Untuk natrium klorida dalam fase gas, hitungan yang sama memberi sekitar delapan puluh persen.", ["delapan belas persen"], 1.0, tts="Artinya ikatan ha se el hanya delapan belas persen ionik. Ia kovalen polar. Untuk natrium klorida dalam fase gas, hitungan yang sama memberi sekitar delapan puluh persen."),  # visual: batang skala 0–100% sifat ion: HCl 18%, NaCl 80%
    L("Momen dipol adalah vektor. Pada air, dua dipol O H masing-masing satu koma lima satu debye membentuk sudut seratus empat koma lima derajat.", ["adalah vektor"], tts="Momen dipol adalah vektor. Pada air, dua dipol o ha masing-masing satu koma lima satu debye membentuk sudut seratus empat koma lima derajat."),  # visual: molekul air dengan dua panah dipol ikatan
    L("Komponen mendatarnya saling meniadakan, komponen sepanjang sumbu menjumlah. Hasilnya satu koma delapan lima debye, persis nilai terukur.", ["satu koma delapan lima debye"]),  # visual: p = 2(1,51)cos 52,25° = 1,85 D; komponen mendatar dicoret
    L("Seandainya air lurus, kedua dipol saling hapus dan air tidak polar. Air akan menjadi gas pada suhu kamar dan tidak bisa melarutkan garam. Bentuk bengkok itulah rahasia air.", ["Bentuk bengkok"], 1.0),  # visual: sudut molekul dibuka ke 180°, panah resultan menyusut ke nol; lalu kembali bengkok
], part=4),
S("lattice", "Energi kisi kristal ion", "build", [
    L("Dalam kristal garam, tiap ion tidak hanya merasakan satu tetangga. Ia ditarik enam tetangga terdekat yang berlawanan tanda, ditolak dua belas tetangga berikutnya yang sejenis, dan seterusnya.", ["enam tetangga terdekat"]),  # visual: kisi NaCl 3D berputar; satu ion menyala, tetangga pertama (6) lalu kedua (12) disorot bergantian
    L("Deret tarik dan tolak itu dirangkum dalam satu bilangan, tetapan Madelung. Untuk susunan natrium klorida nilainya satu koma tujuh empat delapan.", ["tetapan Madelung"]),  # visual: kartu U = −M k e² |z₊z₋| / r₀; M = 1,748
    L("Jarak tetangga terdekat nol koma dua delapan dua nanometer. Energi Coulomb tiap pasangan ion sekitar minus delapan koma sembilan elektronvolt, atau minus delapan ratus enam puluh satu kilojoule per mol.", ["delapan ratus enam puluh satu"]),  # visual: U = −(1,748)(1,440)/0,282 = −8,93 eV = −861 kJ/mol
    L("Ion yang terlalu dekat juga saling menolak karena awan elektronnya bertumpang tindih. Tolakan ini mengurangi energi ikat sekitar seperdelapan, sehingga taksiran kita sekitar tujuh ratus lima puluh empat kilojoule per mol.", ["seperdelapan"]),  # visual: 861 × 7/8 = 754 kJ/mol
    L("Nilai terukur tujuh ratus delapan puluh tujuh. Model muatan titik yang sederhana meleset hanya empat persen.", ["empat persen"], 1.0),  # visual: batang 754 vs 787; selisih 4%
    L("Rumus yang sama menjelaskan magnesium oksida: muatan dua kali lipat dan jarak lebih pendek memberi energi kisi sekitar lima kali natrium klorida.", ["lima kali"], 1.0),  # visual: kristal MgO di samping NaCl; |z₊z₋| = 4
], part=4),
S("intermol", "Gaya antarmolekul", "build", [
    L("Molekul netral pun saling tarik, dan semua tarikan itu berasal dari muatan dan dipol. Makin netral pasangannya, makin cepat tarikannya melemah dengan jarak.", ["makin cepat"]),  # visual: tabel tangga: ion–ion 1/r, ion–dipol 1/r², dipol–dipol 1/r³, dispersi 1/r⁶; kurva makin curam
    L("Ion natrium dalam air dikelilingi molekul air yang menghadapkan ujung oksigennya ke ion, pada jarak sekitar nol koma dua empat nanometer.", ["ujung oksigennya"]),  # visual: Na⁺ dikelilingi 6 molekul air, O menghadap ion
    L("Energi ion dan satu dipol air adalah minus k kali e kali p per r kuadrat, sekitar minus sembilan puluh tiga kilojoule per mol, tiga puluh tujuh kali energi termal.", ["tiga puluh tujuh kali"]),  # visual: U = −kep/r² = −1,54e-19 J = −0,96 eV = −93 kJ/mol
    L("Energi hidrasi inilah yang membayar energi kisi ketika garam larut: ion meninggalkan kristal, tetapi langsung dipeluk molekul air.", ["membayar energi kisi"], 1.0),  # visual: ion lepas dari kisi, langsung dikelilingi selubung air; neraca energi seimbang
    L("Dua molekul air segaris, kepala bertemu ekor, berjarak nol koma dua delapan nanometer. Energi dua dipolnya minus dua k p kuadrat per r pangkat tiga, sekitar minus sembilan belas kilojoule per mol.", ["kepala bertemu ekor"]),  # visual: dua dipol air segaris; U = −2kp²/r³ = −3,1e-20 J = −19 kJ/mol
    L("Nilai terukur ikatan hidrogen dalam air sekitar dua puluh kilojoule per mol. Jadi ikatan hidrogen sebagian besar adalah tarikan listrik biasa.", ["tarikan listrik biasa"]),  # visual: 19 vs 20 kJ/mol; jembatan H···O menyala
    L("Besarnya sekitar delapan kali energi termal: cukup kuat untuk membuat air cair, tetapi cukup lemah untuk terus putus dan tersambung kembali.", ["putus dan tersambung kembali"], 1.0),  # visual: jaringan air cair, ikatan hidrogen berkedip putus–sambung
], part=4),
S("debye", "Awan ion dan perisai", "tension", [
    L("Di dalam larutan elektrolit, ada pengaruh kedua selain pelarut: ion-ion lain.", ["ion-ion lain"]),  # visual: larutan dengan banyak ion + dan − bergerak termal
    L("Di sekitar ion positif, ion negatif sedikit lebih sering dijumpai. Rata-rata waktu, tiap ion dikelilingi awan ion bermuatan lawan yang sama besar.", ["awan ion"]),  # visual: ion + di tengah; ion-ion sekitar bergerak, kerapatan rata-rata membentuk awan biru tipis
    L("Dari jauh, ion dan awannya tampak netral. Potensialnya tidak lagi turun sebagai satu per r, tetapi terpotong cepat di luar jarak yang disebut panjang Debye.", ["panjang Debye"]),  # visual: grafik V(r): kurva 1/r vs kurva terperisai yang jatuh cepat setelah λ_D
    L("Panjang Debye ditentukan oleh kekuatan ion, setengah jumlah konsentrasi kali kuadrat muatan tiap ion. Ion bermuatan dua menyumbang empat kali lebih banyak.", ["kekuatan ion"]),  # visual: kartu I = ½Σcᵢzᵢ²; λ_D ≈ 0,304 nm / √I (air, 25 °C)
    L("Untuk natrium klorida nol koma nol satu molar, kekuatan ionnya nol koma nol satu dan panjang Debye-nya tiga nanometer. Magnesium sulfat pada konsentrasi sama memperisai dua kali lebih rapat, satu koma lima nanometer.", ["dua kali lebih rapat"]),  # visual: dua larutan berdampingan; awan ion MgSO₄ lebih rapat
    L("Di cairan tubuh, sekitar nol koma satu lima molar, panjang Debye hanya nol koma tujuh sembilan nanometer. Muatan pada protein hanya saling merasakan bila hampir bersentuhan.", ["hampir bersentuhan"], 1.0),  # visual: protein dengan muatan permukaan; lingkaran jangkauan 0,79 nm
], part=4),
S("activity", "Koefisien aktivitas", "resolve", [
    L("Karena dipeluk awan bermuatan lawan, ion dalam larutan berperilaku seakan-akan konsentrasinya lebih kecil. Konsentrasi efektif ini disebut aktivitas, gamma kali c.", ["aktivitas"]),  # visual: kartu a = γc; ion dengan awan tampak redup sebagian
    L("Untuk larutan encer, hukum pembatas Debye Hückel memberi: log gamma sama dengan minus nol koma lima nol sembilan kali hasil kali muatan kali akar kekuatan ion.", ["hukum pembatas"], tts="Untuk larutan encer, hukum pembatas Debye Hukel memberi: log gamma sama dengan minus nol koma lima nol sembilan kali hasil kali muatan kali akar kekuatan ion."),  # visual: kartu log γ± = −0,509|z₊z₋|√I
    L("Untuk natrium klorida nol koma nol satu molar, gamma sekitar nol koma delapan sembilan. Nilai terukurnya nol koma sembilan nol. Bahkan di larutan seencer ini, ion sebelas persen kurang aktif.", ["sebelas persen"]),  # visual: log γ = −0,0509 → γ = 0,89; terukur 0,90
    L("Contoh: kelarutan perak klorida di air murni satu koma tiga kali sepuluh pangkat minus lima molar. Bagaimana bila air mengandung kalium nitrat nol koma nol satu molar? Yang tetap adalah K s p, gamma kuadrat kali s kuadrat. Jadi kita butuh gamma, dan gamma butuh kekuatan ion.", ["Yang tetap adalah K s p"]),  # visual: peta: s? ← Ksp tetap = γ²s² ← γ ← I = 0,010
    L("Kekuatan ionnya nol koma nol satu, gamma nol koma delapan sembilan, jadi s sama dengan satu koma tiga kali sepuluh pangkat minus lima dibagi nol koma delapan sembilan: naik dua belas persen, padahal kalium nitrat tidak bereaksi. Inilah efek garam: awan ion memperisai perak dan klorida.", ["efek garam"], 1.0),  # visual: s = 1,3e-5/0,89 = 1,5e-5 mol/L; Ag⁺ dan Cl⁻ dibungkus awan K⁺/NO₃⁻
    L("Jadi hampir seluruh kimia larutan, dari kelarutan sampai kesetimbangan, adalah hukum Coulomb yang dilemahkan pelarut dan diperisai ion-ion tetangga.", ["hukum Coulomb"], 1.0),  # visual: rangkuman: Coulomb → ÷ εᵣ → × perisai e^(−r/λ_D)
], part=4),
]
