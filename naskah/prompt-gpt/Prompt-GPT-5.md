# Tugas: tulis naskah narasi Bagian 5 — "Arus, hambatan, dan daya"

> **Cara menyerahkan hasil (wajib):** setelah selesai, **buat file teks yang bisa diunduh bernama `bagian-5.txt`** berisi seluruh hasil (blok kode Python + bagian "Cek angka"), lalu beri tautan unduhnya di akhir jawaban. Tampilkan juga isinya di chat. Jangan memotong atau meringkas isi file.

Kamu adalah penulis naskah video edukasi fisika berbahasa Indonesia. Kerjakan dengan teliti; hasilmu akan diperiksa dan direvisi oleh editor (hitungan dicek ulang, kalimat yang lemah ditulis ulang).

## Konteks video
- Judul seri: Fisika Umum versi lengkap untuk mahasiswa S1 Kimia (UNESA). Video ini: **"Listrik" — Bab 12 Listrik Statis dan Bab 13 Listrik Dinamis**, total ±70 menit, 7 bagian. Kamu menulis **Bagian 5 saja** (subbab 13.1, 13.2, 13.3). Pembuka video, judul, dan rangkuman akhir ditulis orang lain — jangan dibuat.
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
- **Panjang Bagian 5: ±6.000 karakter narasi total (boleh 5.400–6.600)**, kira-kira 40–55 baris, dibagi merata ke adegan.

## Adegan yang harus ditulis (urutan & id tetap)
1. id `current` — **Arus listrik**: I = ΔQ/Δt, arah konvensional; Contoh 13.1, 13.3, 13.4 arus dalam larutan (kation & anion)
2. id `drift` — **Kelajuan hanyut**: I = nqvA, gerak acak cepat tetapi hanyut sangat lambat; Contoh 13.2 (mengapa lampu menyala seketika)
3. id `ohm` — **Hukum Ohm**: V = IR, ohmik vs non-ohmik (grafik V–I); Contoh 13.5
4. id `resistivity` — **Hambat jenis dan suhu**: R = ρL/A, ρ(T); Contoh 13.6, 13.8 kawat ditarik, 13.9 termometer platina
5. id `microR` — **Gambaran mikroskopik hambatan**: tumbukan elektron dengan kisi, waktu antartumbukan; Contoh 13.11
6. id `power` — **Energi dan daya listrik**: P = VI = I²R = V²/R, kWh; Contoh 13.12, 13.13, 13.15 transmisi tegangan tinggi
7. id `body` — **Listrik dan tubuh**: arus yang berbahaya, hambatan kulit; Contoh 13.18, 13.19

## Format keluaran (WAJIB persis)
Satu blok kode Python saja, berisi daftar pemanggilan `S(...)` dipisah koma. Tidak ada teks lain di dalam blok. Contoh:

```python
S("coulomb", "Hukum Coulomb", "build", [
    L("Sekarang kita ukur seberapa kuat dua muatan saling mendorong.", ["seberapa kuat"]),  # visual: dua bola bermuatan di neraca puntir, benang memuntir
    L("Coulomb menemukan: gaya sebanding dengan hasil kali kedua muatan, dan berbanding terbalik dengan kuadrat jaraknya.", ["kuadrat jaraknya"], 1.0),  # visual: kartu rumus F = k q1 q2 / r² muncul; r digandakan → panah gaya mengecil jadi seperempat
], part=5),
```

- `S(id, judul_adegan, mood, [baris...], part=5)` — mood salah satu: "wonder", "build", "tension", "bright", "resolve".
- `L(teks, [sorotan], jeda)` — sorotan = 1–2 frasa yang **persis** ada di teks (kata kunci subtitle). Jeda opsional: biarkan kosong (0,7 detik) atau 1.0 setelah hasil penting/akhir contoh.
- **Setiap baris wajib diberi komentar `# visual: ...`** yang menjelaskan apa yang tampil/bergerak di layar saat kalimat itu dibacakan (benda apa, bergerak bagaimana, kartu rumus apa, angka mana yang disorot). Visual harus *menjelaskan*, bukan hiasan.
- Rumus di komentar visual boleh ditulis dengan simbol biasa (F = k q₁q₂/r², E = F/q₀).

Setelah blok kode, tulis bagian **"Cek angka"**: daftar setiap angka hasil hitung yang kamu pakai, dengan perhitungannya singkat (misalnya `F = 8,99e9 × 1e-6 × 2e-6 / 0,03² = 20 N`).

## Kutipan buku (sumber materi & angka — patuhi)
## 13.1 Arus listrik

### Muatan yang mengalir

**Arus listrik** adalah laju aliran muatan melalui suatu penampang:

$$
\boxed{I = \frac{\Delta Q}{\Delta t}} \qquad \text{(13.1)}
$$

Satuannya **ampere**: 1 A = 1 C/s. Menurut perjanjian, arah arus adalah arah aliran muatan **positif**. Dalam logam, pembawa muatannya elektron yang negatif, sehingga elektron bergerak **berlawanan** dengan arah arus. Dalam larutan elektrolit, ion positif bergerak searah arus dan ion negatif berlawanan; keduanya menyumbang arus ke arah yang sama.

| Arus | Besarnya |
|---|---|
| Saluran ion tunggal pada membran sel | $10^{-12}$ A |
| Batas terasa oleh tubuh | $10^{-3}$ A |
| Berbahaya bagi jantung | 0,1 A |
| Lampu LED rumah | 0,05 A |
| Setrika, ketel listrik | 5–10 A |
| Starter mobil | 200 A |
| Sel elektrolisis aluminium | $3 \times 10^5$ A |
| Sambaran petir | $3 \times 10^4$ A |

### Kelajuan hanyut

Elektron bebas dalam logam bergerak acak dengan kelajuan sekitar $10^6$ m/s, terus-menerus bertumbukan dengan ion-ion kisi. Tanpa medan, gerak acak itu tidak menghasilkan arus. Jika ujung-ujung kawat diberi beda potensial, medan listrik di dalam kawat menambahkan gerak hanyut kecil yang searah pada gerak acak itu. Kelajuan rata-rata gerak searah ini disebut **kelajuan hanyut**, $v_d$.

Jika tiap satuan volume memuat $n$ pembawa bermuatan $q$, dan penampang kawat $A$, maka dalam waktu $\Delta t$ muatan dalam silinder sepanjang $v_d\Delta t$ melewati penampang:

$$
\boxed{I = nqv_dA} \qquad \text{(13.2)}
$$

Arus tiap satuan luas disebut **rapat arus**: $J = I/A = nqv_d$.

::: {.contoh}
**Contoh 13.1 · Arus dan banyaknya elektron**

(a) Muatan 5,0 C melewati penampang kawat dalam 2,0 s. Berapa arusnya? (b) Berapa elektron melewati penampang tiap detik pada arus 1,0 A?

**Penyelesaian.**

(a) $I = \dfrac{5{,}0}{2{,}0} = 2{,}5$ A.

(b) $\dfrac{1{,}0}{1{,}602 \times 10^{-19}} = 6{,}2 \times 10^{18}$ elektron per detik.

**Memahami hasil.** Enam miliar miliar elektron tiap detik, tetapi itu baru $10^{-5}$ mol. Perlu arus 1 A selama 27 jam untuk mengalirkan satu mol elektron.
:::

::: {.contoh}
**Contoh 13.2 · Seberapa cepat elektron bergerak dalam kawat?**

Kawat tembaga berpenampang 1,0 mm² dialiri arus 1,0 A. Tembaga memiliki $8{,}47 \times 10^{28}$ elektron bebas tiap m³ (satu tiap atom). (a) Berapa kelajuan hanyut elektronnya? (b) Berapa lama sebuah elektron menempuh 1,0 m? (c) Mengapa lampu menyala seketika?

**Penyelesaian.**

(a) $v_d = \dfrac{I}{neA} = \dfrac{1{,}0}{(8{,}47 \times 10^{28})(1{,}602 \times 10^{-19})(1{,}0 \times 10^{-6})} = 7{,}4 \times 10^{-5}$ m/s.

(b) $t = \dfrac{1{,}0}{7{,}4 \times 10^{-5}} = 1{,}4 \times 10^4$ s, hampir empat jam.

(c) Kawat sudah penuh elektron dari ujung ke ujung. Ketika sakelar ditutup, **medan listrik** menjalar sepanjang kawat mendekati laju cahaya, dan semua elektron di seluruh rangkaian mulai hanyut hampir serentak. Elektron yang menyalakan lampu adalah elektron yang sudah ada di dalam kawat pijarnya.

**Memahami hasil.** Perumpamaannya pipa yang sudah penuh air: begitu keran dibuka, air langsung keluar di ujung, walaupun air yang baru masuk belum sampai. Arus bisa besar dengan kelajuan sekecil itu karena pembawanya luar biasa banyak: $n$ dalam tembaga sekitar $10^{29}$ tiap m³. Pada arus bolak-balik 50 Hz, elektron bahkan tidak ke mana-mana; ia hanya bergoyang maju-mundur kurang dari satu mikrometer.
:::

::: {.contoh}
**Contoh 13.3 · Isi sebuah baterai**

Baterai telepon berkapasitas 3000 mA·h. (a) Berapa muatan yang dapat dialirkannya? (b) Berapa mol elektron itu? (c) Jika telepon memakai arus rata-rata 150 mA, berapa lama baterai bertahan?

**Penyelesaian.**

(a) $Q = (3{,}000\ \text{A})(3600\ \text{s}) = 1{,}08 \times 10^4$ C.

(b) $n = \dfrac{Q}{F} = \dfrac{1{,}08 \times 10^4}{96\,485} = 0{,}112$ mol.

(c) $t = \dfrac{3000}{150} = 20$ jam.

**Memahami hasil.** "Kapasitas" baterai dalam mA·h adalah muatan, bukan energi. Dan muatan itu pada dasarnya adalah jumlah zat: 0,112 mol elektron berarti 0,112 mol litium yang berpindah antar-elektrode, sekitar 0,78 g. Baterai adalah reaktor kimia yang hasilnya dihitung dalam coulomb.
:::

::: {.contoh}
**Contoh 13.4 · Arus dalam larutan**

Dalam tabung berpenampang 1,0 cm² berisi larutan NaCl 0,10 mol/L mengalir arus 10 mA. Anggap kedua jenis ion hanyut dengan kelajuan sama. Berapa kelajuan hanyut itu?

**Penyelesaian.** Rapat ion tiap jenis: $n = (0{,}10 \times 10^3\ \text{mol/m}^3)(6{,}022 \times 10^{23}) = 6{,}0 \times 10^{25}\ \text{m}^{-3}$. Kedua jenis ion menyumbang arus, jadi $I = 2nev_dA$:

$$
v_d = \frac{0{,}010}{2(6{,}0 \times 10^{25})(1{,}602 \times 10^{-19})(1{,}0 \times 10^{-4})} = 5{,}2 \times 10^{-6}\ \text{m/s}.
$$

**Memahami hasil.** Lima mikrometer per detik. Ion Na⁺ bergerak ke satu arah dan Cl⁻ ke arah sebaliknya; karena muatannya berlawanan tanda, arus keduanya searah. Dalam kenyataan Cl⁻ sedikit lebih lincah daripada Na⁺ dan membawa bagian arus yang lebih besar (subbab 13.9).
:::

::: {.kuis}
**Kuis cepat 13.1**

Kawat tebal disambung dengan kawat tipis dari bahan sama, dan arus yang sama mengalir melalui keduanya. Di kawat mana elektron hanyut lebih cepat?
:::

## 13.2 Hambatan dan hukum Ohm

### Hukum Ohm

Untuk mengalirkan arus melalui penghantar diperlukan beda potensial. Perbandingan keduanya disebut **hambatan**:

$$
\boxed{R = \frac VI, \qquad V = IR} \qquad \text{(13.3)}
$$

Satuannya **ohm**: 1 Ω = 1 V/A. Georg Ohm menemukan bahwa untuk logam pada suhu tetap, hambatan itu tidak bergantung pada tegangan: arus berbanding lurus dengan tegangan. Itulah **hukum Ohm**, dan bahan yang mematuhinya disebut **ohmik**.

Hukum Ohm bukan hukum alam yang mendasar; ia sifat bahan tertentu. Lampu pijar (yang hambatannya naik ketika memanas), diode, dan larutan elektrolit pada tegangan rendah tidak mematuhinya (Gambar 13.2). Tetapi definisi $R = V/I$ tetap berlaku untuk semua komponen.

Asal hambatan adalah tumbukan: elektron yang dipercepat medan terus-menerus menabrak ion kisi yang bergetar dan menyerahkan energinya. Perumpamaan yang berguna: tegangan seperti beda ketinggian air, arus seperti debit, dan hambatan seperti sempitnya pipa.

### Hambat jenis

Hambatan sebuah kawat sebanding dengan panjangnya dan berbanding terbalik dengan luas penampangnya:

$$
\boxed{R = \rho\frac LA} \qquad \text{(13.4)}
$$

$\rho$ adalah **hambat jenis** (resistivitas), sifat bahan, bersatuan Ω·m. Kebalikannya adalah **konduktivitas**, $\sigma = 1/\rho$, bersatuan siemens per meter (S/m; 1 S = 1 Ω⁻¹).

| Bahan | $\rho$ (Ω·m) pada 20 °C | $\alpha$ (K⁻¹) |
|---|---|---|
| Perak | $1{,}59 \times 10^{-8}$ | 0,0038 |
| Tembaga | $1{,}68 \times 10^{-8}$ | 0,0039 |
| Aluminium | $2{,}65 \times 10^{-8}$ | 0,0039 |
| Wolfram | $5{,}6 \times 10^{-8}$ | 0,0045 |
| Besi | $9{,}7 \times 10^{-8}$ | 0,0050 |
| Platina | $1{,}06 \times 10^{-7}$ | 0,0039 |
| Nikrom | $1{,}10 \times 10^{-6}$ | 0,0004 |
| Grafit | $3{,}5 \times 10^{-5}$ | −0,0005 |
| Air laut | 0,2 | — |
| Silikon murni | $2{,}3 \times 10^3$ | negatif |
| Air murni | $1{,}8 \times 10^5$ | — |
| Kaca | $10^{10}$–$10^{14}$ | — |
| Teflon | $> 10^{13}$ | — |

Hambat jenis bahan terentang lebih dari dua puluh orde besaran, rentang terlebar di antara semua sifat fisika bahan.

### Pengaruh suhu

Pada logam, kenaikan suhu memperkuat getaran kisi sehingga tumbukan lebih sering dan hambatan **naik**:

$$
\boxed{R = R_0\big[1 + \alpha(T - T_0)\big]} \qquad \text{(13.5)}
$$

$\alpha$ adalah **koefisien suhu hambatan**. Pada semikonduktor dan larutan elektrolit terjadi kebalikannya: kenaikan suhu menambah banyaknya pembawa muatan (semikonduktor) atau menurunkan kekentalan pelarut (larutan), sehingga hambatan **turun**. Di bawah suhu tertentu yang sangat rendah, beberapa bahan menjadi **superkonduktor**: hambatannya tepat nol.

::: {.contoh}
**Contoh 13.5 · Hukum Ohm**

(a) Hambatan 4,0 Ω dihubungkan ke baterai 12 V. Berapa arusnya? (b) Arus 0,25 A mengalir melalui lampu ketika tegangannya 3,0 V. Berapa hambatannya?

**Penyelesaian.**

(a) $I = \dfrac{12}{4{,}0} = 3{,}0$ A.

(b) $R = \dfrac{3{,}0}{0{,}25} = 12$ Ω.
:::

::: {.contoh}
**Contoh 13.6 · Hambatan kawat**

(a) Berapa hambatan kawat tembaga sepanjang 10 m berpenampang 1,0 mm²? (b) Berapa penurunan tegangan sepanjang kawat itu ketika dialiri 10 A?

**Penyelesaian.**

(a) $R = \dfrac{(1{,}68 \times 10^{-8})(10)}{1{,}0 \times 10^{-6}} = 0{,}17$ Ω.

(b) $V = IR = (10)(0{,}17) = 1{,}7$ V.

**Memahami hasil.** Kawat penghubung biasanya dianggap tanpa hambatan, dan itu wajar: 0,17 Ω jauh lebih kecil daripada hambatan alat yang dilayaninya. Tetapi pada arus besar penurunan 1,7 V sudah terasa, dan kabel yang terlalu tipis menjadi panas. Itu sebabnya alat berdaya besar memerlukan kabel tebal.
:::

::: {.contoh}
**Contoh 13.7 · Merancang elemen pemanas**

Elemen pemanas 20 Ω hendak dibuat dari kawat nikrom berdiameter 0,50 mm. Berapa panjang kawat yang diperlukan?

**Penyelesaian.** $A = \pi(0{,}25 \times 10^{-3})^2 = 1{,}96 \times 10^{-7}\ \text{m}^2$.

$$
L = \frac{RA}{\rho} = \frac{(20)(1{,}96 \times 10^{-7})}{1{,}10 \times 10^{-6}} = 3{,}6\ \text{m}.
$$

**Memahami hasil.** Kawat sepanjang itu digulung menjadi kumparan. Nikrom dipilih karena hambat jenisnya 65 kali tembaga, hampir tidak berubah dengan suhu, dan tidak teroksidasi ketika membara.
:::

::: {.contoh}
**Contoh 13.8 · Kawat yang ditarik**

Seutas kawat ditarik sampai panjangnya dua kali, dengan volume tetap. Menjadi berapa kali hambatannya?

**Penyelesaian.** Volume $AL$ tetap, jadi penampangnya menjadi setengah. $R = \rho\dfrac LA$: pembilang dua kali, penyebut setengah. Hambatan menjadi **empat kali**.

**Memahami hasil.** Kepekaan ini dimanfaatkan dalam **pengukur regangan**: lembar logam tipis yang ditempelkan pada jembatan atau sayap pesawat, dan hambatannya dipantau untuk mengukur perubahan panjang sekecil sepersejuta.
:::

::: {.contoh}
**Contoh 13.9 · Termometer hambatan platina**

Termometer platina berhambatan 100,0 Ω pada 0 °C. Dalam suatu penangas, hambatannya 138,5 Ω. Berapa suhu penangas? ($\alpha = 0{,}00392$ K⁻¹)

**Penyelesaian.**

$$
T = \frac{R/R_0 - 1}{\alpha} = \frac{0{,}385}{0{,}00392} = 98\ \text{°C}.
$$

**Memahami hasil.** Termometer hambatan platina ("Pt100") adalah patokan pengukuran suhu teliti di laboratorium dan industri, karena platina murni, lembam secara kimia, dan hambatannya berubah hampir linear dengan suhu.
:::

::: {.contoh}
**Contoh 13.10 · Suhu kawat pijar**

Kawat wolfram sebuah lampu berhambatan 20 Ω pada 20 °C dan 240 Ω ketika menyala. Taksir suhunya saat menyala.

**Penyelesaian.**

$$
T - 20 = \frac{240/20 - 1}{0{,}0045} = 2440\ \text{K} \quad\Longrightarrow\quad T \approx 2500\ \text{°C}.
$$

**Memahami hasil.** Hambatan saat dingin dua belas kali lebih kecil, sehingga pada saat dinyalakan arusnya dua belas kali arus normal. Itu sebabnya lampu pijar paling sering putus tepat ketika dinyalakan. Rumus linear (13.5) hanya hampiran pada rentang selebar ini, tetapi hasilnya dekat dengan suhu kerja sebenarnya.
:::

### Gambaran mikroskopik hambatan

Mengapa arus sebanding dengan tegangan? Di antara dua tumbukan, elektron dipercepat medan dengan $a = eE/m$. Tumbukan mengacak arahnya kembali, sehingga kecepatan searah yang sempat terkumpul hanya sebesar $a\tau$, dengan $\tau$ **waktu rata-rata antartumbukan**. Jadi $v_d = eE\tau/m$, sebanding dengan medan. Dengan $J = nev_d$ dan $E = \rho J$:

$$
\rho = \frac{m}{ne^2\tau} . \qquad \text{(13.6)}
$$

Inilah **model Drude**. Hambat jenis kecil jika pembawanya banyak ($n$ besar) dan jarang bertumbukan ($\tau$ panjang). Memanaskan logam memperpendek $\tau$; memanaskan semikonduktor memperbesar $n$. Dua kecenderungan yang berlawanan itu berasal dari satu rumus.

::: {.contoh}
**Contoh 13.11 · Waktu antartumbukan dalam tembaga**

(a) Berapa waktu rata-rata antartumbukan elektron dalam tembaga pada 20 °C? (b) Elektron penghantar tembaga bergerak acak dengan kelajuan $1{,}57 \times 10^6$ m/s. Berapa jarak rata-rata antartumbukannya, dan berapa kali jarak antaratom (0,26 nm)?

**Penyelesaian.**

(a) $\tau = \dfrac{m}{ne^2\rho} = \dfrac{9{,}109 \times 10^{-31}}{(8{,}47 \times 10^{28})(1{,}602 \times 10^{-19})^2(1{,}68 \times 10^{-8})} = 2{,}5 \times 10^{-14}$ s.

(b) $\ell = v\tau = (1{,}57 \times 10^6)(2{,}5 \times 10^{-14}) = 3{,}9 \times 10^{-8}$ m $= 39$ nm, sekitar 150 jarak antaratom.

**Memahami hasil.** Elektron melewati seratus lima puluh atom tanpa menabrak. Menurut fisika klasik itu mustahil: ion-ion kisi memenuhi ruang. Penjelasannya kuantum (Bab 15): elektron adalah gelombang, dan gelombang merambat tanpa hamburan melalui kisi yang teratur sempurna. Yang menghamburkannya hanya **ketidakteraturan**: getaran termal dan atom asing. Itu sebabnya paduan logam selalu menghantar lebih buruk daripada logam murninya.
:::

::: {.kuis}
**Kuis cepat 13.2**

Dua kawat tembaga sama panjang; kawat A berdiameter dua kali kawat B. Bandingkan hambatannya.
:::

## 13.3 Energi dan daya listrik

Muatan $\Delta Q$ yang mengalir melalui beda potensial $V$ kehilangan energi potensial $V\,\Delta Q$. Laju pelepasan energi itu adalah **daya**:

$$
\boxed{P = IV} \qquad \text{(13.7)}
$$

Rumus ini berlaku untuk alat apa pun. Untuk hambatan, dengan $V = IR$:

$$
\boxed{P = I^2R = \frac{V^2}{R}} \qquad \text{(13.8)}
$$

Dalam hambatan, energi itu seluruhnya menjadi kalor (**pemanasan Joule**). Pakai $I^2R$ jika arusnya diketahui atau sama (komponen seri); pakai $V^2/R$ jika tegangannya diketahui atau sama (komponen paralel).

Energi listrik dijual dalam **kilowatt-jam**: 1 kW·h = $3{,}6 \times 10^6$ J.

::: {.contoh}
**Contoh 13.12 · Lampu 60 W**

Lampu bertuliskan "60 W, 220 V". (a) Berapa arus dan hambatannya ketika menyala normal? (b) Berapa dayanya jika tegangan turun menjadi 200 V (anggap hambatan tetap)?

**Penyelesaian.**

(a) $I = \dfrac PV = \dfrac{60}{220} = 0{,}27$ A. $R = \dfrac{V^2}{P} = \dfrac{220^2}{60} = 807$ Ω.

(b) $P = \dfrac{200^2}{807} = 50$ W.

**Memahami hasil.** Tegangan turun 9%, daya turun 17%: daya sebanding dengan kuadrat tegangan. Angka pada alat listrik hanya berlaku pada tegangan yang tertulis.
:::

::: {.contoh}
**Contoh 13.13 · Tagihan listrik**

Pendingin ruangan 1,0 kW dinyalakan 8 jam tiap hari selama 30 hari. Jika tarifnya Rp1.500 per kW·h, berapa biayanya?

**Penyelesaian.** Energi: $(1{,}0)(8)(30) = 240$ kW·h. Biaya: $240 \times 1500 = \text{Rp}360.000$.

**Memahami hasil.** 240 kW·h adalah 864 MJ, setara energi kimia dalam 25 L bensin.
:::

::: {.contoh}
**Contoh 13.14 · Alat yang dibawa ke negara lain**

Ketel listrik "1500 W, 220 V" dipakai di negara bertegangan 110 V. Berapa dayanya di sana?

**Penyelesaian.** $R = \dfrac{220^2}{1500} = 32{,}3$ Ω. $P = \dfrac{110^2}{32{,}3} = 375$ W.

**Memahami hasil.** Tegangan setengah, daya seperempat; air mendidih empat kali lebih lama. Sebaliknya, alat 110 V yang dicolokkan ke 220 V menerima empat kali daya rancangannya dan terbakar.
:::

::: {.contoh}
**Contoh 13.15 · Mengapa listrik dikirim dengan tegangan tinggi**

Daya 100 kW dikirim melalui kabel berhambatan total 2,0 Ω. Hitung daya yang hilang di kabel jika tegangan pengirimannya (a) 220 V; (b) 20 kV.

**Penyelesaian.**

(a) $I = \dfrac{100\,000}{220} = 455$ A. Rugi: $I^2R = (455)^2(2{,}0) = 413$ kW.

(b) $I = \dfrac{100\,000}{20\,000} = 5{,}0$ A. Rugi: $(5{,}0)^2(2{,}0) = 50$ W.

**Memahami hasil.** Hasil (a) lebih besar daripada daya yang hendak dikirim: mustahil. Pada 20 kV ruginya hanya 0,05%. Karena $P = IV$, daya yang sama dapat dikirim dengan arus kecil jika tegangannya besar, dan rugi kabel sebanding dengan **kuadrat** arus. Tegangan dinaikkan dan diturunkan dengan transformator (Bab 14), dan itu alasan pokok jaringan listrik memakai arus bolak-balik.
:::

::: {.contoh}
**Contoh 13.16 · Pemanas celup**

Pemanas celup 500 W dipakai untuk memanaskan 250 g air dari 25 °C sampai 100 °C. Berapa lama, jika tidak ada kalor yang hilang?

**Penyelesaian.** $Q = mc\,\Delta T = (0{,}250)(4186)(75) = 7{,}85 \times 10^4$ J. $t = \dfrac{7{,}85 \times 10^4}{500} = 157$ s.

**Memahami hasil.** Pemanas listrik adalah sumber kalor yang dayanya diketahui dengan teliti, $P = IV$. Karena itu kalorimeter dikalibrasi secara listrik (subbab 10.4).
:::

::: {.contoh}
**Contoh 13.17 · Pemutus arus**

Sebuah rumah bertegangan 220 V memiliki pemutus arus 10 A. Penanak nasi 350 W, setrika 1000 W, dan pompa air 600 W sedang menyala. (a) Berapa arus totalnya? (b) Bolehkah ketel 800 W ikut dinyalakan?

**Penyelesaian.**

(a) $I = \dfrac{350 + 1000 + 600}{220} = 8{,}9$ A.

(b) Dengan ketel: $\dfrac{2750}{220} = 12{,}5$ A. Melebihi 10 A; pemutus arus akan bekerja.

**Memahami hasil.** Daya terbesar yang tersedia $(220)(10) = 2200$ W. Pemutus arus melindungi **kabel**: arus berlebih memanaskan kabel sebanding dengan $I^2$ dan dapat menyebabkan kebakaran.
:::

### Listrik dan tubuh

Yang mencederai adalah **arus** yang melewati tubuh, bukan tegangannya sendiri. Tegangan hanya menentukan berapa arus yang mengalir melalui hambatan tubuh.

| Arus melalui tubuh (50 Hz) | Akibat |
|---|---|
| 1 mA | mulai terasa |
| 5 mA | menyakitkan |
| 10–20 mA | otot kejang, tidak dapat melepas pegangan |
| 50–100 mA | gangguan napas; getar bilik jantung dapat terjadi |
| > 200 mA | luka bakar berat; jantung berhenti |

::: {.contoh}
**Contoh 13.18 · Tangan kering dan tangan basah**

Hambatan tubuh antara kedua tangan sekitar 100 kΩ jika kulit kering, tetapi hanya sekitar 1,5 kΩ jika kulit basah. Berapa arus yang mengalir jika seseorang menyentuh tegangan 220 V dalam kedua keadaan itu?

**Penyelesaian.**

Kering: $I = \dfrac{220}{100\,000} = 2{,}2$ mA. Basah: $I = \dfrac{220}{1500} = 150$ mA.

**Memahami hasil.** Tegangan yang sama: sekadar mengejutkan dalam keadaan pertama, mematikan dalam keadaan kedua. Hampir seluruh hambatan tubuh berada di lapisan kulit kering yang tipis; bagian dalam tubuh adalah larutan elektrolit yang menghantar dengan baik. Karena itu alat listrik tidak boleh disentuh dengan tangan basah, dan stopkontak di kamar mandi dilindungi pemutus arus bocor yang bekerja pada 30 mA.
:::

::: {.contoh}
**Contoh 13.19 · Kabel sambungan yang terlalu tipis**

Pemanas 2200 W, 220 V dihubungkan dengan kabel sambungan sepanjang 20 m dari kawat tembaga berpenampang 0,75 mm². (a) Berapa hambatan kabel (arus menempuh dua kawat)? (b) Berapa penurunan tegangan dan daya yang hilang di kabel pada arus 10 A?

**Penyelesaian.**

(a) Panjang kawat 40 m: $R = \dfrac{(1{,}68 \times 10^{-8})(40)}{0{,}75 \times 10^{-6}} = 0{,}90$ Ω.

(b) $V = (10)(0{,}90) = 9{,}0$ V. $P = (10)^2(0{,}90) = 90$ W.

**Memahami hasil.** Sembilan puluh watt memanaskan kabel sepanjang 20 m, cukup untuk membuatnya hangat; jika kabel itu masih tergulung, kalornya terperangkap dan penyekatnya dapat meleleh. Kabel sambungan untuk alat berdaya besar harus tebal dan diurai seluruhnya.
:::

::: {.kuis}
**Kuis cepat 13.3**

Dua lampu, 25 W dan 100 W, dirancang untuk tegangan yang sama. Lampu mana yang hambatannya lebih besar?
:::


## Sebelum menyerahkan, periksa sendiri
- Semua adegan di daftar ada, urutan dan id sesuai.
- Total narasi 5.400–6.600 karakter; setiap baris punya `# visual:`.
- Setiap sorotan muncul persis di teksnya; tidak ada angka/simbol yang ditulis sebagai angka di teks narasi.
- Semua angka sama dengan kutipan buku; hitungan baru dicek ulang.
- File `bagian-5.txt` sudah dibuat dan tautannya diberikan.
