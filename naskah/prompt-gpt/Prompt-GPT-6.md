# Tugas: tulis naskah narasi Bagian 6 — "Rangkaian listrik"

> **Cara menyerahkan hasil (wajib):** setelah selesai, **buat file teks yang bisa diunduh bernama `bagian-6.txt`** berisi seluruh hasil (blok kode Python + bagian "Cek angka"), lalu beri tautan unduhnya di akhir jawaban. Tampilkan juga isinya di chat. Jangan memotong atau meringkas isi file.

Kamu adalah penulis naskah video edukasi fisika berbahasa Indonesia. Kerjakan dengan teliti; hasilmu akan diperiksa dan direvisi oleh editor (hitungan dicek ulang, kalimat yang lemah ditulis ulang).

## Konteks video
- Judul seri: Fisika Umum versi lengkap untuk mahasiswa S1 Kimia (UNESA). Video ini: **"Listrik" — Bab 12 Listrik Statis dan Bab 13 Listrik Dinamis**, total ±70 menit, 7 bagian. Kamu menulis **Bagian 6 saja** (subbab 13.4, 13.5, 13.6, 13.7, 13.8). Pembuka video, judul, dan rangkuman akhir ditulis orang lain — jangan dibuat.
- Penonton: mahasiswa tahun pertama yang ingin **benar-benar paham**, dari dasar sampai mendalam. Mereka tidak suka video yang tergesa-gesa atau yang cuma menghafal rumus.
- Gaya visual: animasi vektor bergerak (muatan, garis medan, elektron mengalir, grafik yang tergambar). Rumus tampil di kartu layar; narasi menjelaskan maknanya.

## Cara menjelaskan (wajib)
1. **Bangun konsep pelan-pelan**: mulai dari pengamatan atau pertanyaan → gagasan → rumus → arti tiap simbol → batas berlakunya → contoh angka.
2. **Contoh dihitung tuntas di layar**: sebutkan data, langkah, hasil, lalu *makna* hasilnya ("artinya…"). Minimal satu contoh per adegan; pakai contoh dari kutipan buku di bawah (angka harus sama dengan buku).
3. Tunjukkan **cara berpikir**: mengapa langkah ini dipilih, kesalahan umum, cek satuan, cek masuk akal (orde besar).
4. Hubungkan ke kimia bila memang bagian materi (ion, molekul polar, larutan, elektrolisis) — tanpa selingan "di kehidupan sehari-hari" yang tidak menambah pemahaman.
5. Setiap adegan diawali kalimat orientasi ("Sekarang kita…") dan diakhiri satu kalimat inti yang merangkum.
6. Bahasa Indonesia baku yang enak didengar, kalimat aktif, tidak kaku. Hindari "Penting untuk dicatat", "Dengan kata lain" berulang, dan basa-basi.

## Aturan teks narasi (dibaca mesin TTS, juga tampil sebagai subtitle)
- **Angka, simbol, dan satuan ditulis sebagai kata**: "satu koma enam kali sepuluh pangkat minus sembilan belas coulomb", "F sama dengan k kali q satu kali q dua per r kuadrat", "delapan koma sembilan kali sepuluh pangkat sembilan newton meter kuadrat per coulomb kuadrat". Koma desimal ("satu koma enam"). Pakai "sekitar" untuk pembulatan.
- Satu baris = 1–2 kalimat, paling panjang ±220 karakter.
- Rumus lengkap boleh disebut sekali, lalu rujuk dengan kata ("rumus tadi", "gaya Coulomb").
- **Panjang Bagian 6: ±6.000 karakter narasi total (boleh 5.400–6.600)**, kira-kira 40–55 baris, dibagi merata ke adegan.

## Adegan yang harus ditulis (urutan & id tetap)
1. id `emf` — **Ggl dan hambatan dalam**: ε, V = ε − Ir, tegangan jepit; Contoh 13.20, 13.21 aki mobil
2. id `series` — **Seri dan paralel**: R seri & paralel, I sama vs V sama; Contoh 13.22–13.25
3. id `kirchhoff` — **Hukum Kirchhoff**: simpul (kekekalan muatan), loop (kekekalan energi), aturan tanda; contoh dua loop dikerjakan tuntas
4. id `meters` — **Alat ukur listrik**: amperemeter seri hambatan kecil, voltmeter paralel hambatan besar, jembatan Wheatstone, potensiometer
5. id `rc` — **Rangkaian RC**: pengisian/pengosongan, τ = RC, kurva eksponensial, 63 %; contoh dari buku

## Format keluaran (WAJIB persis)
Satu blok kode Python saja, berisi daftar pemanggilan `S(...)` dipisah koma. Tidak ada teks lain di dalam blok. Contoh:

```python
S("coulomb", "Hukum Coulomb", "build", [
    L("Sekarang kita ukur seberapa kuat dua muatan saling mendorong.", ["seberapa kuat"]),  # visual: dua bola bermuatan di neraca puntir, benang memuntir
    L("Coulomb menemukan: gaya sebanding dengan hasil kali kedua muatan, dan berbanding terbalik dengan kuadrat jaraknya.", ["kuadrat jaraknya"], 1.0),  # visual: kartu rumus F = k q1 q2 / r² muncul; r digandakan → panah gaya mengecil jadi seperempat
], part=6),
```

- `S(id, judul_adegan, mood, [baris...], part=6)` — mood salah satu: "wonder", "build", "tension", "bright", "resolve".
- `L(teks, [sorotan], jeda)` — sorotan = 1–2 frasa yang **persis** ada di teks (kata kunci subtitle). Jeda opsional: biarkan kosong (0,7 detik) atau 1.0 setelah hasil penting/akhir contoh.
- **Setiap baris wajib diberi komentar `# visual: ...`** yang menjelaskan apa yang tampil/bergerak di layar saat kalimat itu dibacakan (benda apa, bergerak bagaimana, kartu rumus apa, angka mana yang disorot). Visual harus *menjelaskan*, bukan hiasan.
- Rumus di komentar visual boleh ditulis dengan simbol biasa (F = k q₁q₂/r², E = F/q₀).

Setelah blok kode, tulis bagian **"Cek angka"**: daftar setiap angka hasil hitung yang kamu pakai, dengan perhitungannya singkat (misalnya `F = 8,99e9 × 1e-6 × 2e-6 / 0,03² = 20 N`).

## Kutipan buku (sumber materi & angka — patuhi)
## 13.4 Ggl dan hambatan dalam

### Sumber ggl

Agar arus terus mengalir, harus ada sesuatu yang mengangkat muatan kembali ke potensial tinggi, seperti pompa mengangkat air. Alat itu disebut **sumber gaya gerak listrik** (ggl): baterai, sel surya, generator. **Ggl**, $\varepsilon$, adalah energi yang diberikan sumber tiap satuan muatan; satuannya volt. Dalam baterai, energi itu berasal dari reaksi kimia (subbab 13.9).

### Hambatan dalam

Baterai nyata memiliki **hambatan dalam** $r$, yang berasal dari elektrolit dan elektrodenya. Ketika arus $I$ mengalir, sebagian tegangan hilang di dalam baterai sendiri. **Tegangan jepit** pada kutub-kutubnya:

$$
\boxed{V = \varepsilon - Ir, \qquad I = \frac{\varepsilon}{R + r}} \qquad \text{(13.9)}
$$

Tegangan jepit sama dengan ggl hanya ketika tidak ada arus. Makin besar arus yang ditarik, makin rendah tegangan jepitnya.

::: {.contoh}
**Contoh 13.20 · Tegangan jepit**

Baterai 1,5 V berhambatan dalam 0,50 Ω dihubungkan ke lampu 2,5 Ω. Berapa arus dan tegangan pada lampu?

**Penyelesaian.** $I = \dfrac{1{,}5}{2{,}5 + 0{,}50} = 0{,}50$ A. $V = IR = (0{,}50)(2{,}5) = 1{,}25$ V.

**Memahami hasil.** Atau $V = \varepsilon - Ir = 1{,}5 - 0{,}25 = 1{,}25$ V. Seperenam ggl hilang di dalam baterai, menjadi kalor. Baterai tua "lemah" terutama karena hambatan dalamnya membesar, bukan karena ggl-nya turun.
:::

::: {.contoh}
**Contoh 13.21 · Aki mobil**

Tegangan aki tanpa beban 12,6 V. Ketika motor starter menarik 50 A, tegangan jepitnya turun menjadi 10,6 V. (a) Berapa hambatan dalamnya? (b) Berapa arus hubung singkatnya? (c) Berapa daya terbesar yang dapat diberikannya kepada beban?

**Penyelesaian.**

(a) $r = \dfrac{12{,}6 - 10{,}6}{50} = 0{,}040$ Ω.

(b) $I = \dfrac{\varepsilon}{r} = \dfrac{12{,}6}{0{,}040} = 315$ A.

(c) Daya pada beban terbesar ketika $R = r$: $P = \dfrac{\varepsilon^2}{4r} = \dfrac{12{,}6^2}{4(0{,}040)} = 990$ W.

**Memahami hasil.** Hambatan dalam aki sangat kecil, sehingga ia sanggup memberi ratusan ampere. Delapan baterai senter 1,5 V terseri juga memberi 12 V, tetapi hambatan dalamnya puluhan kali lebih besar dan tidak akan memutar starter. Hubung singkat aki berbahaya: 315 A melelehkan kunci pas. Pada keadaan (c), setengah daya hilang di dalam aki; daya terbesar tidak sama dengan efisiensi terbaik.
:::

::: {.kuis}
**Kuis cepat 13.4**

Mengapa lampu mobil meredup sesaat ketika mesin distarter?
:::

## 13.5 Rangkaian seri dan paralel

$$
\boxed{\text{seri: } R = R_1 + R_2 + \dots \qquad \text{paralel: } \frac1R = \frac1{R_1} + \frac1{R_2} + \dots} \qquad \text{(13.10)}
$$

| | Seri | Paralel |
|---|---|---|
| Yang sama | arus | tegangan |
| Yang terbagi | tegangan, sebanding $R$ | arus, berbanding terbalik $R$ |
| Hambatan pengganti | lebih besar daripada yang terbesar | lebih kecil daripada yang terkecil |
| Jika satu putus | semua padam | yang lain tetap menyala |

Susunan seri memperpanjang jalan arus; susunan paralel menambah jalur. Untuk dua hambatan paralel: $R = \dfrac{R_1R_2}{R_1 + R_2}$. Instalasi rumah tersusun paralel: tiap alat mendapat tegangan penuh dan dapat dimatikan sendiri-sendiri.

::: {.strategi}
**Strategi · Menyederhanakan rangkaian**

1. Cari kelompok hambatan yang jelas seri (satu jalur tanpa cabang) atau jelas paralel (kedua ujungnya bertemu).
2. Ganti kelompok itu dengan hambatan penggantinya, gambar ulang, dan ulangi sampai tersisa satu hambatan.
3. Hitung arus total dari sumber.
4. Kembali selangkah demi selangkah: pada bagian seri arusnya sama; pada bagian paralel tegangannya sama.
5. Periksa: jumlah tegangan sepanjang jalur harus sama dengan tegangan sumber, dan jumlah arus cabang harus sama dengan arus induk.
:::

::: {.contoh}
**Contoh 13.22 · Seri**

Hambatan 2,0 Ω, 3,0 Ω, dan 5,0 Ω diseri pada 20 V. Berapa arus dan tegangan pada tiap hambatan?

**Penyelesaian.** $R = 10$ Ω, $I = 2{,}0$ A. Tegangannya: 4,0 V; 6,0 V; 10 V.

**Memahami hasil.** Jumlahnya 20 V. Hambatan terbesar mendapat bagian tegangan terbesar.
:::

::: {.contoh}
**Contoh 13.23 · Paralel**

Hambatan 6,0 Ω dan 12 Ω diparalel pada 12 V. Berapa hambatan pengganti, arus total, dan arus tiap cabang?

**Penyelesaian.** $R = \dfrac{(6{,}0)(12)}{18} = 4{,}0$ Ω. $I = 3{,}0$ A. Arus cabang: $\dfrac{12}{6{,}0} = 2{,}0$ A dan $\dfrac{12}{12} = 1{,}0$ A.

**Memahami hasil.** $2{,}0 + 1{,}0 = 3{,}0$ A. Arus lebih banyak memilih jalur berhambatan kecil, tetapi tidak seluruhnya.
:::

::: {.contoh}
**Contoh 13.24 · Gabungan**

Hambatan 6,0 Ω dan 3,0 Ω diparalel, dan gabungan itu diseri dengan 4,0 Ω pada baterai 12 V. Tentukan arus dan daya pada tiap hambatan.

**Penyelesaian.** Paralel: $\dfrac{(6{,}0)(3{,}0)}{9{,}0} = 2{,}0$ Ω. Total: $4{,}0 + 2{,}0 = 6{,}0$ Ω. Arus total: 2,0 A, seluruhnya melalui 4,0 Ω.

Tegangan pada bagian paralel: $(2{,}0)(2{,}0) = 4{,}0$ V. Arus: $\dfrac{4{,}0}{6{,}0} = 0{,}67$ A melalui 6,0 Ω dan $\dfrac{4{,}0}{3{,}0} = 1{,}33$ A melalui 3,0 Ω.

Daya: $(2{,}0)^2(4{,}0) = 16$ W; $\dfrac{4{,}0^2}{6{,}0} = 2{,}7$ W; $\dfrac{4{,}0^2}{3{,}0} = 5{,}3$ W.

**Memahami hasil.** Jumlah daya 24 W, sama dengan daya baterai $IV = (2{,}0)(12)$.
:::

::: {.contoh}
**Contoh 13.25 · Dua lampu diseri**

Dua lampu "60 W, 220 V" diseri pada 220 V. Berapa daya tiap lampu (anggap hambatan tetap)?

**Penyelesaian.** Tiap lampu mendapat 110 V, setengah tegangan rancangannya. Daya sebanding $V^2$: $60 \times \tfrac14 = 15$ W tiap lampu.

**Memahami hasil.** Total 30 W, bukan 120 W. Lampu yang diseri menyala redup. Jika diparalel, masing-masing menyala penuh 60 W.
:::

::: {.contoh}
**Contoh 13.26 · Pembagi tegangan**

Hambatan 6,0 kΩ dan 3,0 kΩ diseri pada 9,0 V. (a) Berapa tegangan pada hambatan 3,0 kΩ? (b) Berapa tegangan itu jika sebuah alat berhambatan 3,0 kΩ dipasang paralel dengannya?

**Penyelesaian.**

(a) $V = 9{,}0 \times \dfrac{3{,}0}{6{,}0 + 3{,}0} = 3{,}0$ V.

(b) 3,0 kΩ paralel 3,0 kΩ menjadi 1,5 kΩ: $V = 9{,}0 \times \dfrac{1{,}5}{7{,}5} = 1{,}8$ V.

**Memahami hasil.** Pembagi tegangan adalah cara termudah memperoleh tegangan lebih kecil, tetapi keluarannya **turun** begitu dibebani. Pembagi hanya baik jika hambatan beban jauh lebih besar daripada hambatan pembaginya. Elektrode kaca pH meter, yang hambatannya ratusan megaohm, karena itu memerlukan alat ukur berhambatan masukan sangat besar.
:::

::: {.contoh}
**Contoh 13.27 · Menyusun paket baterai**

Sel litium-ion 3,7 V berkapasitas 3,0 A·h dan berhambatan dalam 0,050 Ω. Delapan sel disusun menjadi dua untai paralel, masing-masing empat sel seri. Tentukan ggl, kapasitas, energi, dan hambatan dalam paket itu.

**Penyelesaian.**

Empat sel seri: ggl $4 \times 3{,}7 = 14{,}8$ V; hambatan dalam $4 \times 0{,}050 = 0{,}20$ Ω; kapasitas tetap 3,0 A·h (muatan yang sama melewati semua sel).

Dua untai paralel: ggl tetap 14,8 V; hambatan dalam $0{,}20/2 = 0{,}10$ Ω; kapasitas $2 \times 3{,}0 = 6{,}0$ A·h.

Energi: $(14{,}8)(6{,}0) = 89$ W·h.

**Memahami hasil.** Energi total sama dengan delapan kali energi satu sel, $8 \times 11{,}1 = 89$ W·h, bagaimanapun susunannya. Seri menaikkan tegangan; paralel menaikkan kapasitas dan kemampuan arus. Paket baterai mobil listrik memuat ribuan sel yang disusun dengan asas ini.
:::

::: {.contoh}
**Contoh 13.28 · Rangkaian tiga tingkat**

Hambatan $R_1 = 2{,}0$ Ω diseri dengan gabungan paralel dua cabang: cabang pertama $R_2 = 6{,}0$ Ω; cabang kedua $R_3 = 2{,}0$ Ω dan $R_4 = 4{,}0$ Ω yang diseri. Rangkaian diberi 12 V. Tentukan tegangan pada $R_4$.

**Penyelesaian.** Cabang kedua: $2{,}0 + 4{,}0 = 6{,}0$ Ω. Paralel dengan 6,0 Ω: 3,0 Ω. Total: $2{,}0 + 3{,}0 = 5{,}0$ Ω. Arus total: $\dfrac{12}{5{,}0} = 2{,}4$ A.

Tegangan pada gabungan paralel: $(2{,}4)(3{,}0) = 7{,}2$ V. Arus cabang kedua: $\dfrac{7{,}2}{6{,}0} = 1{,}2$ A. Tegangan pada $R_4$: $(1{,}2)(4{,}0) = 4{,}8$ V.

**Memahami hasil.** Sederhanakan dari dalam ke luar, lalu kembali dari luar ke dalam. Tegangan pada $R_1$ adalah 4,8 V; $4{,}8 + 7{,}2 = 12$ V.
:::

::: {.kuis}
**Kuis cepat 13.5**

Tiga lampu identik: dua diparalel, lalu gabungan itu diseri dengan lampu ketiga. Lampu mana yang paling terang?
:::

## 13.6 Hukum Kirchhoff

Banyak rangkaian tidak dapat disederhanakan menjadi seri dan paralel, misalnya rangkaian dengan dua baterai di cabang yang berbeda. Untuk itu Gustav Kirchhoff merumuskan dua aturan, yang sebenarnya hanyalah dua hukum kekekalan.

::: {.inti}
**Hukum titik cabang** (kekekalan muatan). Jumlah arus yang masuk ke suatu titik cabang sama dengan jumlah arus yang keluar darinya.

**Hukum simpal** (kekekalan energi). Jumlah aljabar perubahan potensial sepanjang lintasan tertutup mana pun sama dengan nol.
:::

Perjanjian tanda ketika mengelilingi simpal:

| Melewati | Searah | Berlawanan |
|---|---|---|
| Hambatan (terhadap arah arus) | $-IR$ | $+IR$ |
| Baterai (dari kutub − ke kutub +) | $+\varepsilon$ | $-\varepsilon$ |

::: {.strategi}
**Strategi · Memakai hukum Kirchhoff**

1. Beri nama arus di tiap cabang dan **pilih arahnya sesukamu**. Jika hasilnya negatif, arah sebenarnya berlawanan dengan pilihanmu.
2. Tulis hukum titik cabang. Untuk $N$ titik cabang, hanya $N - 1$ persamaan yang bebas.
3. Tulis hukum simpal sebanyak yang diperlukan, sampai jumlah persamaan sama dengan jumlah arus yang tidak diketahui.
4. Selesaikan sistem persamaan itu.
5. Periksa dengan simpal yang belum dipakai, atau dengan neraca daya.
:::

::: {.contoh}
**Contoh 13.29 · Rangkaian dua simpal**

Pada Gambar 13.5, $\varepsilon_1 = 12$ V, $\varepsilon_2 = 6{,}0$ V, $R_1 = 2{,}0$ Ω, $R_2 = 3{,}0$ Ω, dan $R_3 = 4{,}0$ Ω. Kutub positif kedua baterai di atas. Tentukan ketiga arus.

**Penyelesaian.**

Titik cabang atas: $I_1 + I_2 = I_3$.

Simpal kiri (searah jarum jam, mulai dari baterai 1): $12 - 2{,}0I_1 - 4{,}0I_3 = 0$.

Simpal kanan (berlawanan jarum jam, mulai dari baterai 2): $6{,}0 - 3{,}0I_2 - 4{,}0I_3 = 0$.

Dari kedua simpal: $I_1 = 6{,}0 - 2{,}0I_3$ dan $I_2 = 2{,}0 - 1{,}33I_3$. Masukkan ke persamaan titik cabang:

$$
8{,}0 - 3{,}33I_3 = I_3 \quad\Longrightarrow\quad I_3 = 1{,}85\ \text{A}, \qquad I_1 = 2{,}31\ \text{A}, \qquad I_2 = -0{,}46\ \text{A}.
$$

**Memahami hasil.** $I_2$ negatif: arus di cabang kanan sebenarnya mengalir **masuk** ke kutub positif baterai 2. Baterai itu sedang diisi oleh baterai 1. Neraca daya: baterai 1 memberi $(12)(2{,}31) = 27{,}7$ W; baterai 2 menyerap $(6{,}0)(0{,}46) = 2{,}8$ W; hambatan-hambatan membuang $(2{,}31)^2(2{,}0) + (0{,}46)^2(3{,}0) + (1{,}85)^2(4{,}0) = 24{,}9$ W. Seimbang.
:::

::: {.contoh}
**Contoh 13.30 · Mengisi aki**

Pengisi aki ber-ggl 14,0 V dan berhambatan dalam 0,10 Ω dihubungkan ke aki 12,0 V berhambatan dalam 0,050 Ω (kutub positif ke kutub positif). (a) Berapa arus pengisiannya? (b) Berapa tegangan jepit aki selama diisi? (c) Dari daya yang masuk ke aki, berapa yang tersimpan sebagai energi kimia?

**Penyelesaian.**

(a) Satu simpal: $14{,}0 - 0{,}10I - 0{,}050I - 12{,}0 = 0$, jadi $I = 13$ A.

(b) $V = \varepsilon + Ir = 12{,}0 + (13{,}3)(0{,}050) = 12{,}7$ V.

(c) Daya masuk: $(12{,}7)(13{,}3) = 169$ W. Yang tersimpan: $\varepsilon I = (12{,}0)(13{,}3) = 160$ W. Sisanya, 9 W, menjadi kalor di dalam aki.

**Memahami hasil.** Ketika baterai diisi, arus dipaksa melawan ggl-nya dan reaksi kimianya berjalan terbalik; tegangan jepitnya **lebih besar** daripada ggl. Pengisian cepat berarti arus besar dan pemanasan $I^2r$ yang besar; itu sebabnya telepon menghangat ketika diisi cepat.
:::

::: {.contoh}
**Contoh 13.31 · Memancing aki yang lemah**

Aki lemah (ggl 11,0 V; hambatan dalam 0,50 Ω) dibantu aki sehat (12,6 V; 0,040 Ω) yang dipasang paralel dengan kabel pancing. Keduanya melayani motor starter berhambatan 0,10 Ω. Berapa arus starter, dan berapa sumbangan tiap aki?

**Penyelesaian.** Misalkan tegangan pada starter $V$. Hukum titik cabang: arus dari kedua aki sama dengan arus starter:

$$
\frac{11{,}0 - V}{0{,}50} + \frac{12{,}6 - V}{0{,}040} = \frac{V}{0{,}10} \quad\Longrightarrow\quad 22 + 315 = V(2{,}0 + 25 + 10) \quad\Longrightarrow\quad V = 9{,}1\ \text{V}.
$$

Arus starter: $\dfrac{9{,}1}{0{,}10} = 91$ A. Dari aki sehat: $\dfrac{12{,}6 - 9{,}1}{0{,}040} = 87$ A. Dari aki lemah: $\dfrac{11{,}0 - 9{,}1}{0{,}50} = 3{,}8$ A.

**Memahami hasil.** $87 + 3{,}8 = 91$ A. Aki sehat memikul hampir seluruh beban, karena hambatan dalamnya jauh lebih kecil. Sendirian, aki lemah hanya memberi $\dfrac{11{,}0}{0{,}60} = 18$ A, tidak cukup untuk memutar mesin. Cara "tegangan titik cabang" seperti ini sering lebih cepat daripada menulis persamaan simpal.
:::

::: {.kuis}
**Kuis cepat 13.6**

Dalam menyelesaikan soal Kirchhoff, kamu memperoleh arus bernilai −2 A. Apakah kamu melakukan kesalahan?
:::

## 13.7 Alat ukur listrik

### Amperemeter dan voltmeter

**Amperemeter** mengukur arus, jadi harus dipasang **seri** agar arus melewatinya. Agar tidak mengubah arus yang diukur, hambatannya harus **sangat kecil**.

**Voltmeter** mengukur beda potensial antara dua titik, jadi dipasang **paralel**. Agar tidak mengambil arus dari rangkaian, hambatannya harus **sangat besar**.

Keduanya dapat dibuat dari **galvanometer**, alat peka yang jarumnya menyimpang penuh pada arus kecil $I_g$ dan berhambatan $R_g$:

- menjadi amperemeter dengan hambatan kecil paralel (**shunt**) yang melewatkan sebagian besar arus;
- menjadi voltmeter dengan hambatan besar seri (**pengali**) yang menahan sebagian besar tegangan.

::: {.contoh}
**Contoh 13.32 · Membuat amperemeter dan voltmeter**

Galvanometer menyimpang penuh pada 1,0 mA dan berhambatan 50 Ω. (a) Berapa hambatan shunt agar menjadi amperemeter 1,0 A? (b) Berapa hambatan seri agar menjadi voltmeter 10 V?

**Penyelesaian.**

(a) Pada simpangan penuh, 1,0 mA lewat galvanometer dan 999 mA lewat shunt; tegangan keduanya sama:

$$
R_s = \frac{I_gR_g}{I - I_g} = \frac{(0{,}0010)(50)}{0{,}999} = 0{,}050\ \Omega .
$$

(b) Pada 10 V arusnya harus 1,0 mA, jadi hambatan total 10 kΩ: $R = 10\,000 - 50 = 9950$ Ω.

**Memahami hasil.** Amperemeter itu berhambatan 0,05 Ω, voltmeternya 10 kΩ, sesuai tuntutan masing-masing. Voltmeter digital modern berhambatan 10 MΩ atau lebih.
:::

::: {.contoh}
**Contoh 13.33 · Voltmeter yang mengganggu**

Dua hambatan 100 kΩ diseri pada 10,0 V. Voltmeter berhambatan 100 kΩ dipakai untuk mengukur tegangan pada salah satunya. Berapa yang terbaca?

**Penyelesaian.** Tanpa voltmeter, tegangannya 5,00 V. Dengan voltmeter terpasang, hambatan itu menjadi $100 \parallel 100 = 50$ kΩ:

$$
V = 10{,}0 \times \frac{50}{100 + 50} = 3{,}33\ \text{V}.
$$

**Memahami hasil.** Pembacaan keliru sepertiganya. Alat ukur selalu menjadi bagian dari rangkaian yang diukurnya. Dengan voltmeter 10 MΩ, hasilnya 4,98 V. Aturan praktis: hambatan voltmeter harus paling sedikit seratus kali hambatan yang diukur.
:::

### Jembatan Wheatstone

Cara paling teliti mengukur hambatan adalah membandingkannya dengan hambatan yang diketahui, memakai **jembatan Wheatstone** (Gambar 13.6). Salah satu hambatan diatur sampai galvanometer menunjuk nol. Pada keadaan seimbang itu:

$$
\boxed{\frac{R_1}{R_2} = \frac{R_3}{R_x} \quad\Longrightarrow\quad R_x = \frac{R_2R_3}{R_1}} \qquad \text{(13.11)}
$$

Keunggulan **metode nol**: hasilnya tidak bergantung pada tegangan baterai atau pada ketelitian skala galvanometer; galvanometer hanya perlu menunjukkan "nol atau tidak".

::: {.contoh}
**Contoh 13.34 · Jembatan Wheatstone**

Jembatan seimbang ketika $R_1 = 100$ Ω, $R_2 = 250$ Ω, dan $R_3 = 40{,}0$ Ω. Berapa $R_x$?

**Penyelesaian.** $R_x = \dfrac{(250)(40{,}0)}{100} = 100$ Ω.

**Memahami hasil.** Termometer hambatan, pengukur regangan, dan sel konduktivitas larutan semuanya dibaca dengan jembatan seperti ini. Untuk larutan dipakai arus bolak-balik, agar tidak terjadi elektrolisis di elektrode.
:::

### Potensiometer

Voltmeter biasa menarik arus, sehingga yang terukur adalah tegangan jepit, bukan ggl. **Potensiometer** membandingkan ggl yang tidak diketahui dengan penurunan tegangan sepanjang kawat seragam yang dialiri arus tetap. Kontak geser dipindahkan sampai galvanometer menunjuk nol; pada saat itu **tidak ada arus** yang ditarik dari sel yang diukur, dan

$$
\frac{\varepsilon_x}{\varepsilon_s} = \frac{L_x}{L_s} . \qquad \text{(13.12)}
$$

::: {.contoh}
**Contoh 13.35 · Mengukur ggl tanpa menarik arus**

Pada sebuah potensiometer, sel baku 1,018 V seimbang pada panjang kawat 50,9 cm. Sel yang hendak diukur seimbang pada 72,5 cm. Berapa ggl-nya?

**Penyelesaian.** $\varepsilon_x = 1{,}018 \times \dfrac{72{,}5}{50{,}9} = 1{,}450$ V.

**Memahami hasil.** Dalam elektrokimia, potensial sel harus diukur tanpa arus: begitu arus mengalir, konsentrasi di dekat elektrode berubah dan tegangan menyimpang dari nilai kesetimbangannya. Voltmeter elektronik berhambatan sangat besar kini menggantikan potensiometer, tetapi asasnya sama: ukur tanpa menarik arus.
:::

::: {.kuis}
**Kuis cepat 13.7**

Apa yang terjadi jika amperemeter secara keliru dipasang paralel dengan baterai?
:::

## 13.8 Rangkaian RC

Sampai di sini arus tidak berubah dengan waktu. Jika rangkaian memuat kapasitor, arus dan tegangan berubah selama kapasitor terisi atau terkosongkan.

### Mengisi dan mengosongkan

Kapasitor $C$ kosong dihubungkan ke baterai $\varepsilon$ melalui hambatan $R$. Mula-mula arus besar, $\varepsilon/R$. Ketika muatan menumpuk, tegangan kapasitor melawan baterai dan arus mengecil. Hukum simpal, $\varepsilon - IR - Q/C = 0$, memberi

$$
\boxed{V_C = \varepsilon\left(1 - e^{-t/\tau}\right), \qquad I = \frac{\varepsilon}{R}e^{-t/\tau}, \qquad \tau = RC} \qquad \text{(13.13)}
$$

Jika kapasitor bermuatan dikosongkan melalui hambatan:

$$
\boxed{V_C = V_0\,e^{-t/\tau}, \qquad I = \frac{V_0}{R}e^{-t/\tau}} \qquad \text{(13.14)}
$$

$\tau = RC$ disebut **tetapan waktu**. (Periksa satuannya: Ω·F = (V/A)(C/V) = C/A = s.)

| Waktu | Pengisian (bagian dari $\varepsilon$) | Pengosongan (bagian dari $V_0$) |
|---|---|---|
| $\tau$ | 63% | 37% |
| $2\tau$ | 86% | 14% |
| $3\tau$ | 95% | 5% |
| $5\tau$ | 99,3% | 0,7% |

Waktu paruhnya $t_{1/2} = \tau\ln 2 = 0{,}693\,RC$. Bentuk eksponen ini sama persis dengan pendinginan Newton (subbab 10.6), peluruhan radioaktif, dan kinetika reaksi orde satu: dalam semuanya, **laju perubahan sebanding dengan besaran itu sendiri**.

::: {.contoh}
**Contoh 13.36 · Mengisi kapasitor**

Kapasitor 100 μF diisi dari baterai 12 V melalui hambatan 10 kΩ. (a) Berapa tetapan waktunya? (b) Berapa tegangan kapasitor setelah 2,0 s? (c) Berapa arus awal, dan arus setelah 2,0 s?

**Penyelesaian.**

(a) $\tau = (1{,}0 \times 10^4)(100 \times 10^{-6}) = 1{,}0$ s.

(b) $V_C = 12(1 - e^{-2{,}0}) = 12(0{,}865) = 10{,}4$ V.

(c) $I_0 = \dfrac{12}{10\,000} = 1{,}2$ mA. Setelah 2,0 s: $1{,}2\,e^{-2{,}0} = 0{,}16$ mA.

**Memahami hasil.** Tegangan pada hambatan setelah 2,0 s adalah $(0{,}16\ \text{mA})(10\ \text{k}\Omega) = 1{,}6$ V, dan $10{,}4 + 1{,}6 = 12$ V. Hukum simpal terpenuhi pada setiap saat.
:::

::: {.contoh}
**Contoh 13.37 · Denyut defibrilator**

Kapasitor 70 μF bertegangan 5000 V dikosongkan melalui dada pasien yang berhambatan 50 Ω. (a) Berapa tetapan waktunya? (b) Berapa arus awalnya? (c) Setelah berapa lama tegangan tinggal 1%?

**Penyelesaian.**

(a) $\tau = (50)(70 \times 10^{-6}) = 3{,}5$ ms.

(b) $I_0 = \dfrac{5000}{50} = 100$ A.

(c) $t = \tau\ln 100 = (3{,}5)(4{,}61) = 16$ ms.

**Memahami hasil.** Seratus ampere selama beberapa milidetik menghentikan getar tak teratur otot jantung, sehingga pemacu alaminya dapat mengambil alih. Setelah $5\tau$ kapasitor praktis kosong.
:::

::: {.contoh}
**Contoh 13.38 · Mengukur hambatan yang sangat besar**

Kapasitor 1,00 μF bermuatan dihubungkan ke bahan penyekat yang hendak diuji. Tegangannya turun menjadi setengah dalam 35 s. Berapa hambatan bahan itu?

**Penyelesaian.** $t_{1/2} = RC\ln 2$:

$$
R = \frac{35}{(1{,}00 \times 10^{-6})(0{,}693)} = 5{,}0 \times 10^7\ \Omega = 50\ \text{M}\Omega .
$$

**Memahami hasil.** Hambatan sebesar ini sukar diukur dengan ohmmeter biasa, tetapi mudah dengan stopwatch. Cara berpikirnya sama dengan menentukan tetapan laju dari waktu paruh.
:::

::: {.contoh}
**Contoh 13.39 · Tetapan waktu membran sel**

Tiap meter persegi membran sel saraf memiliki kapasitansi $1{,}0 \times 10^{-2}$ F dan hambatan bocor 1,0 Ω (yaitu 1,0 Ω·m²). Berapa tetapan waktunya? Apakah bergantung pada ukuran sel?

**Penyelesaian.** Untuk membran seluas $A$: $C = (1{,}0 \times 10^{-2})A$ dan $R = \dfrac{1{,}0}{A}$.

$$
\tau = RC = (1{,}0)(1{,}0 \times 10^{-2}) = 10\ \text{ms}.
$$

**Memahami hasil.** Luasnya tercoret: tetapan waktu adalah sifat membran, bukan sifat sel. Sepuluh milidetik adalah skala waktu khas sinyal saraf. Sel tidak dapat menanggapi rangsang yang jauh lebih cepat daripada itu; kapasitansi membrannya harus terisi lebih dulu.
:::

::: {.contoh}
**Contoh 13.40 · Lampu kedip**

Lampu neon menyala tiba-tiba ketika tegangannya mencapai 80 V, lalu mengosongkan kapasitor yang terpasang paralel dengannya hampir seketika. Kapasitor 0,50 μF itu diisi dari sumber 120 V melalui hambatan 1,0 MΩ. Berapa selang waktu antarkedipan?

**Penyelesaian.** $\tau = (1{,}0 \times 10^6)(0{,}50 \times 10^{-6}) = 0{,}50$ s. Kapasitor terisi dari nol sampai 80 V:

$$
80 = 120(1 - e^{-t/\tau}) \quad\Longrightarrow\quad t = \tau\ln\frac{120}{120 - 80} = (0{,}50)\ln 3 = 0{,}55\ \text{s}.
$$

**Memahami hasil.** Rangkaian RC adalah jam yang paling sederhana. Pewaktu elektronik, lampu sein, dan alat pacu jantung memakai asas yang sama: kapasitor terisi perlahan sampai ambang, lalu dikosongkan. Sel saraf pun "menembak" dengan cara serupa.
:::

::: {.kuis}
**Kuis cepat 13.8**

Hambatan dalam rangkaian RC dijadikan dua kali. Apa yang terjadi pada (a) muatan akhir kapasitor; (b) waktu untuk mencapainya?
:::


## Sebelum menyerahkan, periksa sendiri
- Semua adegan di daftar ada, urutan dan id sesuai.
- Total narasi 5.400–6.600 karakter; setiap baris punya `# visual:`.
- Setiap sorotan muncul persis di teksnya; tidak ada angka/simbol yang ditulis sebagai angka di teks narasi.
- Semua angka sama dengan kutipan buku; hitungan baru dicek ulang.
- File `bagian-6.txt` sudah dibuat dan tautannya diberikan.
