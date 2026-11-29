from base import S, L

SCENES = [
S("potenergy", "Energi potensial listrik", "wonder", [
    L("Gaya dan medan adalah vektor, dan menjumlahkan vektor sering merepotkan. Fisika punya jalan pintas yang lebih ringan: energi.", ["jalan pintas"]),  # visual: tumpukan panah vektor memudar, diganti satu angka energi berwarna jingga
    L("Dekatkan dua muatan positif perlahan-lahan. Apakah usaha yang kita keluarkan bergantung pada lintasannya?", ["lintasannya"]),  # visual: tahan satu muatan, gerakkan yang lain ke titik akhir yang sama lewat dua jalur
    L("Saat mendaki bukit, usaha melawan gravitasi hanya bergantung pada ketinggian awal dan akhir.", ["ketinggian awal dan akhir"]),  # visual: jejak pendek dan panjang berakhir pada garis ketinggian yang sama
    L("Gaya listrik statis juga konservatif. Usaha medan sama dengan berkurangnya energi potensial, apa pun lintasannya.", ["konservatif"]),  # visual: kedua penghitung usaha menunjukkan nilai akhir yang sama, W_medan = −ΔU
    L("Untuk dua muatan titik di vakum, kalikan tetapan Coulomb dengan kedua muatan beserta tandanya, lalu bagi dengan jaraknya.", ["beserta tandanya"]),  # visual: U = kq₁q₂/r, tandai r dan tetapkan U = 0 pada r → ∞
    L("Untuk lima nanocoulomb dan dua mikrocoulomb pada jarak tiga puluh sentimeter, hasilnya sekitar tiga persepuluh milijoule.", ["tiga persepuluh milijoule"], 1.0),  # visual: pasangan 12.26, U = (8,988×10⁹)(5×10⁻⁹)(2×10⁻⁶)/0,30 ≈ 0,30 mJ
    L("Mendekatkan muatan sejenis memerlukan energi, sedangkan mendekatkan muatan berlainan tanda melepaskan energi.", ["melepaskan energi"]),  # visual: dua kurva U(r): sejenis naik ke kiri, berlainan turun ke kiri
    L("Inilah bahasa yang dipakai kimia. Ikatan terbentuk karena energi turun saat muatan berlawanan mendekat, dan memutus ikatan berarti mendaki kembali kurva itu.", ["mendaki kembali"], 1.0),  # visual: ikuti dua kurva U(r) dari kanan ke kiri, satu naik dari nol dan satu turun
], part=3),
S("potential", "Potensial listrik", "build", [
    L("Energi potensial bergantung pada dua muatan sekaligus. Kita ingin besaran yang hanya milik sumbernya, seperti medan. Caranya: ganti muatan uji dan lihat apa yang tetap.", ["ganti muatan uji"]),  # visual: sumber tetap di tempat, ganti muatan uji dan bandingkan U dengan q
    L("Bagi energi potensial dengan muatan uji beserta tandanya. Hasilnya potensial listrik, dalam volt, yaitu joule per coulomb.", ["joule per coulomb"]),  # visual: kartu V = U/q₀ = kQ/r; satuan V = J/C
    L("Bayangkan potensial sebagai ketinggian. Muatan positif cenderung mengalir dari potensial tinggi ke rendah, seperti air turun dari bukit. Beda potensial itulah yang kita sebut tegangan.", ["sebagai ketinggian"]),  # visual: V = U/q = kQ/r untuk satu sumber titik Q dengan V(∞) = 0
    L("Kalikan tetapan Coulomb dengan lima nanocoulomb lalu bagi dengan nol koma tiga meter. Hasilnya sekitar seratus lima puluh volt.", ["seratus lima puluh volt"]),  # visual: 12.26, (8,988×10⁹)(5×10⁻⁹)/0,30 ≈ 150 V
    L("Usaha untuk membawa muatan tadi perlahan dari jauh adalah dua mikrocoulomb kali seratus lima puluh volt, sekitar tiga persepuluh milijoule.", ["membawa muatan"]),  # visual: W_luar = qΔV = (2×10⁻⁶)(150) J, sorot C × J/C = J
    L("Kini ada sumber positif dua nanocoulomb pada jarak tiga puluh sentimeter dan negatif tiga nanocoulomb pada jarak empat puluh sentimeter.", ["negatif tiga nanocoulomb"]),  # visual: 12.27, tarik penggaris dari P ke tiap sumber dan hitung kQ/r masing-masing
    L("Karena potensial skalar, kita jumlahkan kedua kontribusi dengan tandanya dan mendapat sekitar minus tujuh koma lima volt.", ["jumlahkan kedua kontribusi"], 1.0),  # visual: 59,9 V − 67,4 V ≈ −7,5 V, sorot kontribusi negatif yang lebih besar
], part=3),
S("ev", "Elektronvolt", "build", [
    L("Untuk atom dan molekul, ada satuan energi yang lebih praktis. Percepat satu muatan elementer melalui beda potensial satu volt. Energinya bertambah satu elektronvolt.", ["satu elektronvolt"]),  # visual: satu muatan melintasi ΔV, kartu 1 eV = e × 1 V
    L("Nilainya satu koma enam nol dua kali sepuluh pangkat minus sembilan belas joule. Joule terlalu besar untuk satu atom, sedangkan elektronvolt pas dengan skala energi ikatan dan ionisasi.", ["pas dengan skala"]),  # visual: ubah C·V menjadi J, lalu beralih ke skala energi hidrogen
    L("Dalam hidrogen, pada jarak nol koma nol lima dua sembilan nanometer, energi potensial elektron sekitar minus dua puluh tujuh koma dua elektronvolt.", ["energi potensial elektron"]),  # visual: 12.28, U = −ke²/r = −1,440/0,0529 eV, satuan nm tercoret
    L("Energi kinetiknya setengah besar energi potensialnya. Totalnya sekitar minus tiga belas koma enam elektronvolt, jadi elektron terikat.", ["elektron terikat"], 1.0),  # visual: K + U = 13,6 − 27,2 = −13,6 eV, panah ionisasi naik 13,6 eV menuju nol
    L("Dari diam, elektron dan proton yang masing-masing dipercepat lewat seribu volt memperoleh seribu elektronvolt. Proton lebih lambat karena massanya lebih besar.", ["seribu elektronvolt"]),  # visual: 12.29, polaritas dibalik untuk proton, K = |qΔV| = 1,602×10⁻¹⁶ J, v = √(2K/m) memberi 1,9×10⁷ dan 4,4×10⁵ m/s
    L("Partikel alfa berenergi lima megaelektronvolt mendekati inti emas tepat dari depan. Di titik balik, energi kinetik awal seluruhnya menjadi energi potensial.", ["titik balik"]),  # visual: 12.31, anggap inti tetap, tunjukkan K berkurang sejak jauh dan U naik hingga K_awal = k(2e)(79e)/r
    L("Dari kekekalan energi, jarak terdekatnya sekitar empat puluh enam femtometer dari pusat inti.", ["empat puluh enam femtometer"], 1.0),  # visual: r = 2×79×1,440/(5,0×10⁶) nm ≈ 46 fm, hentikan partikel lalu balik arahnya
], part=3),
S("gradient", "Medan dan potensial", "build", [
    L("Medan dan potensial adalah dua wajah dari satu hal. Bayangkan peta kontur gunung: garis-garis yang menghubungkan titik setinggi.", ["peta kontur"]),  # visual: lanskap potensial 3D di sekitar muatan, diproyeksikan menjadi garis kontur
    L("Medan selalu menunjuk ke arah potensial turun paling curam, seperti air yang memilih jalan tercuram menuruni lereng. Makin rapat konturnya, makin kuat medannya.", ["turun paling curam"]),  # visual: ubah grafik tinggi V menjadi kontur, gerakkan titik mengikuti arah penurunan tercepat
    L("Untuk medan seragam, minus perubahan potensial dibagi perpindahan memberi komponen medan sepanjang sumbu ukur.", ["minus perubahan potensial"]),  # visual: Eₓ = −ΔV/Δx, sorot ΔV = V_akhir − V_awal, rapatkan titik ukur untuk menunjukkan −dV/dx
    L("Sepanjang permukaan ekuipotensial, potensial tetap. Karena itu komponen medan sepanjang permukaan nol dan garis medan memotongnya tegak lurus.", ["tegak lurus"]),  # visual: geser titik di sepanjang kontur, lalu munculkan panah normal ke kontur
    L("Antarpelat, dua belas volt dibagi tiga milimeter memberi sekitar empat ribu volt per meter.", ["empat ribu volt per meter"]),  # visual: 12.30, E = 12/0,0030 V/m, bandingkan dengan 0,070 V dibagi 7,0 nm
    L("Pada membran, tujuh puluh milivolt dalam tujuh nanometer memberi sekitar sepuluh juta volt per meter.", ["sepuluh juta volt per meter"]),  # visual: tampilkan 0,070/(7,0×10⁻⁹) V/m, beralih dari Eₓ ke U = qV
    L("Pada jarak nol koma dua tiga enam nanometer, energi Coulomb pasangan ion natrium dan klorida dalam gas sekitar minus enam koma satu elektronvolt.", ["energi Coulomb"]),  # visual: 12.32, U = −1,440/0,236 eV ≈ −6,10 eV, konversi menjadi −589 kJ/mol
    L("Transfer elektron memerlukan satu koma lima tiga elektronvolt. Tarikan ion menurunkan energi sehingga pembentukan pasangan melepas sekitar empat koma lima tujuh elektronvolt.", ["pembentukan pasangan melepas"], 1.0),  # visual: naik 5,14 − 3,61 = 1,53 eV lalu turun 6,10 eV, ΔE = −4,57 eV dalam model ion titik
], part=3),
S("capacitor", "Kapasitor", "build", [
    L("Kapasitor adalah alat penyimpan muatan dan energi: dua penghantar yang dipisah isolator. Hubungkan dua pelat ke baterai. Elektron berpindah lewat kabel, memberi pelat muatan sama besar dan berlawanan tanda.", ["berlawanan tanda"]),  # visual: ikuti elektron di kedua kabel, beri label +Q dan −Q pada pelat
    L("Kapasitansi adalah besar muatan satu pelat dibagi tegangan antarpelat. Satu farad berarti satu coulomb per volt.", ["muatan satu pelat"]),  # visual: C = Q/V, kurung salah satu pelat saat membaca Q
    L("Kapasitansi hanya bergantung pada bentuk dan ukuran, bukan pada muatannya. Untuk pelat sejajar, C sama dengan epsilon nol kali luas pelat dibagi lebar celah.", ["bentuk dan ukuran"]),  # visual: kartu C = ε₀A/d; pelat melebar → C naik, celah melebar → C turun
    L("Pelat yang lebih luas menampung lebih banyak muatan pada tegangan yang sama. Celah yang lebih sempit membuat muatan berlawanan saling menarik lebih kuat, sehingga lebih banyak muatan bisa dikumpulkan.", ["Celah yang lebih sempit"]),  # visual: C ≈ ε₀A/d, beri label luas yang saling berhadapan dan abaikan efek tepi
    L("Luas seratus sentimeter persegi dan celah satu milimeter memberi sekitar delapan puluh sembilan pikofarad. Pada dua belas volt muatannya sekitar satu koma satu nanocoulomb.", ["delapan puluh sembilan pikofarad"]),  # visual: 12.34, masukkan 0,0100 m² dan 0,0010 m, hitung Q = CV, balik rumus untuk 1 F sehingga A ≈ 113 km²
    L("Membran sel juga memisahkan dua penghantar, yakni larutan di kedua sisinya. Gunakan permitivitas lemak dan tebal membran tiga nanometer.", ["larutan di kedua sisinya"]),  # visual: 12.38, C/A = 3ε₀/d ≈ 0,89 µF/cm², kalikan dengan luas sel bulat berjari-jari 10 µm
    L("Pada tujuh puluh milivolt, muatan tiap sisi setara sekitar empat koma sembilan juta ion bermuatan tunggal, sebagian kecil ion kalium sel.", ["sebagian kecil ion kalium"], 1.0),  # visual: hitung Q = CV lalu Q/e, bandingkan dengan 3,8×10¹¹ ion pada 0,150 mol/L, fraksi ≈ 1,3×10⁻⁵
], part=3),
S("capenergy", "Energi kapasitor dan gabungannya", "tension", [
    L("Di mana energi kapasitor tersimpan, dan berapa besarnya? Isi kapasitor perlahan. Muatan berikutnya melewati beda potensial yang lebih besar.", ["beda potensial yang lebih besar"]),  # visual: gambar garis V = Q/C mulai dari nol, arsir usaha untuk setiap tambahan muatan
    L("Saat kapasitansi tetap, rata-ratanya setengah tegangan akhir. Energi dalam medan ialah setengah kapasitansi kali tegangan akhir kuadrat.", ["setengah tegangan akhir"]),  # visual: luas segitiga pada grafik V(Q) = ½QV = ½CV², sorot ruang di antara pelat
    L("Pada lima ribu volt, kapasitor defibrilator tujuh puluh mikrofarad menyimpan delapan ratus tujuh puluh lima joule.", ["delapan ratus tujuh puluh lima joule"]),  # visual: 12.35, U = ½(70×10⁻⁶)(5000)² J
    L("Bagi dengan waktu pelepasan lima milidetik. Daya rata-ratanya sekitar seratus delapan puluh kilowatt.", ["waktu pelepasan"], 1.0),  # visual: P = 875/0,0050 = 175 000 W ≈ 1,8×10⁵ W
    L("Pada tegangan sama, muatan cabang paralel dijumlahkan. Dua dan empat mikrofarad memberi kapasitansi total enam mikrofarad.", ["tegangan sama"]),  # visual: 12.36, C_p = 2 + 4 = 6 µF, sorot kedua simpul bersama
    L("Pasang gabungan itu seri dengan tiga mikrofarad. Jumlahkan kebalikan kapasitansi lalu balik hasilnya, yakni dua mikrofarad.", ["kebalikan kapasitansi"]),  # visual: 1/C = 1/6 + 1/3 dalam µF⁻¹, Q = (2 µF)(12 V) = 24 µC
    L("Dalam seri, besar muatan sama, sehingga tiga mikrofarad mendapat delapan volt dan enam mikrofarad mendapat empat volt.", ["besar muatan sama"], 1.0),  # visual: bagi 24 µC dengan tiap kapasitansi, cek 8 + 4 = 12 V, pada cabang paralel cek 2×4 + 4×4 = 8 + 16 = 24 µC
], part=3),
S("dielectric", "Dielektrik", "bright", [
    L("Hampir semua kapasitor nyata tidak berisi udara. Celahnya diisi isolator yang disebut dielektrik, dan kapasitansinya melonjak. Mengapa?", ["dielektrik"]),  # visual: kapasitor udara; lempeng isolator meluncur masuk, angka C naik
    L("Medan di antara pelat memutar molekul polar hingga dipolnya cenderung searah medan.", ["dipolnya"]),  # visual: perbesar bahan, putar dipol tetap, ujung negatif menghadap pelat positif
    L("Pada molekul tak polar, awan elektron bergeser terhadap inti. Muatan terikat di permukaan bahan menghasilkan medan yang melawan medan pelat.", ["Muatan terikat"]),  # visual: geser awan elektron, tampilkan dipol terimbas dan dua panah medan yang berlawanan
    L("Pada muatan pelat tetap dan celah terisi penuh, medan serta tegangan turun dengan faktor kapa, permitivitas relatif bahan. Karena C sama dengan Q per V, kapasitansinya naik kapa kali.", ["muatan pelat tetap"]),  # visual: E = E₀/κ, V = Ed dan C = Q/V = κC₀
    L("Pada mika, kalikan delapan puluh sembilan pikofarad dengan lima koma empat. Hasilnya sekitar empat ratus delapan puluh pikofarad.", ["lima koma empat"]),  # visual: 12.40, ganti udara dengan mika, C ≈ 5,4 × 89 pF
    L("Pada tegangan tetap dua belas volt, baterai memasok muatan tambahan. Muatan dan energi menjadi lima koma empat kali semula.", ["muatan tambahan"]),  # visual: V tetap, bandingkan Q = CV dan U = ½CV² sebelum dan sesudah penyisipan
    L("Pada superkapasitor, lapisan ion berjarak sekitar setengah nanometer dari elektrode. Dengan kapa sekitar sepuluh, tiap meter persegi memberi sekitar nol koma satu delapan farad.", ["lapisan ion"]),  # visual: 12.42, perbesar lapisan ganda, hitung C/A = 10ε₀/(0,50 nm)
    L("Dengan luas seribu meter persegi per gram karbon aktif, kapasitansinya sekitar seratus delapan puluh farad per gram.", ["seratus delapan puluh farad per gram"], 1.0),  # visual: telusuri permukaan pori, kalikan 0,18 F/m² dengan 1000 m²/g
], part=3),
S("solvent", "Coulomb di dalam pelarut", "resolve", [
    L("Kini rendam dua ion dalam air. Oksigen menghadap ion positif dan ujung hidrogen menghadap ion negatif, membentuk selubung hidrasi.", ["selubung hidrasi"]),  # visual: putar molekul air di sekeliling Na⁺ dan Cl⁻, tandai Oδ⁻ dan Hδ⁺
    L("Dalam model medium seragam, bagi gaya dan energi Coulomb di vakum dengan permitivitas relatif air, sekitar tujuh puluh delapan koma lima.", ["medium seragam"]),  # visual: pada r tetap, F = F₀/εᵣ dan U = U₀/εᵣ, panah tarik memendek
    L("Untuk ion natrium dan klorida berjarak nol koma dua delapan dua nanometer, pemisahan di ruang hampa perlu sekitar lima koma satu elektronvolt.", ["pemisahan di ruang hampa"]),  # visual: 12.39, |U| = 1,440/0,282 eV, bandingkan dengan k_BT = 0,0257 eV pada 298 K
    L("Dalam air, energinya sekitar nol koma nol enam lima elektronvolt. Biayanya turun dari sekitar dua ratus menjadi dua setengah kali energi termal.", ["dua setengah kali"]),  # visual: bagi 5,1 dengan 78,5 lalu bagi dengan 0,0257, ion terhidrasi bergerak menjauh dan menyebar
    L("Pada jarak Bjerrum, besar energi Coulomb dua ion bermuatan tunggal sama dengan energi termal.", ["jarak Bjerrum"]),  # visual: 12.41, ke²/(κℓ) = k_BT menghasilkan ℓ ≈ 56 nm/κ pada 298 K
    L("Hasilnya sekitar lima puluh enam nanometer di ruang hampa, nol koma tujuh satu nanometer di air, dan dua koma tiga nanometer di etanol.", ["nol koma tujuh satu nanometer"]),  # visual: bandingkan 56/1, 56/78,5 dan 56/24 pada satu sumbu jarak
    L("Dalam air, tarikan baru mengalahkan gerak termal pada jarak pendek, sehingga ion lebih mudah terpisah dan tersebar.", ["terpisah dan tersebar"]),  # visual: tandai daerah |U| > k_BT di kiri jarak Bjerrum tiap pelarut
    L("Itulah jawaban teka-teki garam yang larut dalam air: bukan reaksi kimia, melainkan satu bilangan, tetapan dielektrik air yang besar.", ["tetapan dielektrik air"], 1.0),  # visual: tandai daerah |U| > k_BT di kiri jarak Bjerrum tiap pelarut
], part=3),
]
