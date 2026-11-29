# Tugas: tulis naskah narasi Bagian 3 — "Potensial, kapasitor, dan dielektrik"

> **Cara menyerahkan hasil (wajib):** setelah selesai, **buat file teks yang bisa diunduh bernama `bagian-3.txt`** berisi seluruh hasil (blok kode Python + bagian "Cek angka"), lalu beri tautan unduhnya di akhir jawaban. Tampilkan juga isinya di chat. Jangan memotong atau meringkas isi file.

Kamu adalah penulis naskah video edukasi fisika berbahasa Indonesia. Kerjakan dengan teliti; hasilmu akan diperiksa dan direvisi oleh editor (hitungan dicek ulang, kalimat yang lemah ditulis ulang).

## Konteks video
- Judul seri: Fisika Umum versi lengkap untuk mahasiswa S1 Kimia (UNESA). Video ini: **"Listrik" — Bab 12 Listrik Statis dan Bab 13 Listrik Dinamis**, total ±70 menit, 7 bagian. Kamu menulis **Bagian 3 saja** (subbab 12.6, 12.7, 12.8). Pembuka video, judul, dan rangkuman akhir ditulis orang lain — jangan dibuat.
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
- **Panjang Bagian 3: ±6.000 karakter narasi total (boleh 5.400–6.600)**, kira-kira 40–55 baris, dibagi merata ke adegan.

## Adegan yang harus ditulis (urutan & id tetap)
1. id `potenergy` — **Energi potensial listrik**: gaya konservatif, U = kq₁q₂/r, analogi gravitasi
2. id `potential` — **Potensial listrik**: V = U/q, V = kq/r, superposisi skalar; Contoh 12.26, 12.27
3. id `ev` — **Elektronvolt**: 1 eV = 1,602×10⁻¹⁹ J; Contoh 12.28 energi atom hidrogen −13,6 eV, 12.29, 12.31 jarak terdekat ke inti
4. id `gradient` — **Medan dan potensial**: E = −ΔV/Δx, ekuipotensial ⟂ garis medan; Contoh 12.30, 12.32 energi sepasang ion
5. id `capacitor` — **Kapasitor**: C = Q/V, pelat sejajar C = ε₀A/d; Contoh 12.34, 12.38 membran sel
6. id `capenergy` — **Energi kapasitor dan gabungannya**: U = ½CV², energi tersimpan di medan; seri & paralel; Contoh 12.35 defibrilator, 12.36
7. id `dielectric` — **Dielektrik**: κ, polarisasi molekul melemahkan medan, C naik; Contoh 12.40, 12.42 superkapasitor
8. id `solvent` — **Coulomb di dalam pelarut**: F dibagi εᵣ ≈ 78 untuk air, hidrasi ion; Contoh 12.39 mengapa garam larut, 12.41 jarak Bjerrum

## Format keluaran (WAJIB persis)
Satu blok kode Python saja, berisi daftar pemanggilan `S(...)` dipisah koma. Tidak ada teks lain di dalam blok. Contoh:

```python
S("coulomb", "Hukum Coulomb", "build", [
    L("Sekarang kita ukur seberapa kuat dua muatan saling mendorong.", ["seberapa kuat"]),  # visual: dua bola bermuatan di neraca puntir, benang memuntir
    L("Coulomb menemukan: gaya sebanding dengan hasil kali kedua muatan, dan berbanding terbalik dengan kuadrat jaraknya.", ["kuadrat jaraknya"], 1.0),  # visual: kartu rumus F = k q1 q2 / r² muncul; r digandakan → panah gaya mengecil jadi seperempat
], part=3),
```

- `S(id, judul_adegan, mood, [baris...], part=3)` — mood salah satu: "wonder", "build", "tension", "bright", "resolve".
- `L(teks, [sorotan], jeda)` — sorotan = 1–2 frasa yang **persis** ada di teks (kata kunci subtitle). Jeda opsional: biarkan kosong (0,7 detik) atau 1.0 setelah hasil penting/akhir contoh.
- **Setiap baris wajib diberi komentar `# visual: ...`** yang menjelaskan apa yang tampil/bergerak di layar saat kalimat itu dibacakan (benda apa, bergerak bagaimana, kartu rumus apa, angka mana yang disorot). Visual harus *menjelaskan*, bukan hiasan.
- Rumus di komentar visual boleh ditulis dengan simbol biasa (F = k q₁q₂/r², E = F/q₀).

Setelah blok kode, tulis bagian **"Cek angka"**: daftar setiap angka hasil hitung yang kamu pakai, dengan perhitungannya singkat (misalnya `F = 8,99e9 × 1e-6 × 2e-6 / 0,03² = 20 N`).

## Kutipan buku (sumber materi & angka — patuhi)
## 12.6 Energi potensial dan potensial listrik

### Gaya listrik bersifat konservatif

Seperti gravitasi, gaya listrik bersifat konservatif: usaha yang dilakukannya tidak bergantung pada jalur, sehingga ada energi potensial. Untuk dua muatan titik berjarak $r$:

$$
\boxed{U = \frac{kq_1q_2}{r}} \qquad \text{(12.14)}
$$

dengan $U = 0$ pada jarak tak berhingga. Di sini tanda muatan **diikutkan**:

- muatan tak sejenis: $U < 0$. Sistemnya terikat; perlu energi untuk memisahkannya.
- muatan sejenis: $U > 0$. Perlu usaha untuk mendekatkannya; jika dilepas, keduanya saling menjauh.

Untuk banyak muatan, energi potensial total adalah jumlah (12.14) untuk **setiap pasangan**. Rumus ini adalah dasar hampir semua hitungan energi dalam kimia: energi ionisasi, energi kisi, energi ikatan ion.

### Potensial listrik

Seperti medan adalah gaya tiap satuan muatan, **potensial listrik** adalah energi potensial tiap satuan muatan:

$$
\boxed{V = \frac{U}{q}, \qquad U = qV} \qquad \text{(12.15)}
$$

Satuannya **volt**: 1 V = 1 J/C. Potensial adalah skalar, jadi menjumlahkannya jauh lebih mudah daripada menjumlahkan medan. Potensial oleh muatan titik $Q$:

$$
\boxed{V = \frac{kQ}{r}} \qquad \text{(12.16)}
$$

positif di dekat muatan positif, negatif di dekat muatan negatif. Yang bermakna secara fisis adalah **beda potensial** (tegangan) antara dua titik. Usaha oleh gaya listrik ketika muatan $q$ berpindah dari A ke B:

$$
W = q(V_A - V_B) . \qquad \text{(12.17)}
$$

Muatan positif "jatuh" ke potensial yang lebih rendah; muatan negatif "jatuh" ke potensial yang lebih tinggi.

### Elektronvolt

Energi yang diperoleh satu muatan elementer ketika melewati beda potensial satu volt disebut **elektronvolt**:

$$
\boxed{1\ \text{eV} = 1{,}602 \times 10^{-19}\ \text{J}} \qquad \text{(12.18)}
$$

| Energi | Besarnya |
|---|---|
| Energi termal $k_BT$ pada 298 K | 0,0257 eV |
| Ikatan hidrogen | 0,2 eV |
| Foton cahaya tampak | 1,8–3,1 eV |
| Ikatan kovalen | 2–10 eV |
| Ionisasi atom hidrogen | 13,6 eV |
| Sinar-X | $10^3$–$10^5$ eV |

Untuk mengubah ke satuan kimia: **1 eV per partikel = 96,49 kJ/mol**. Angka itu adalah tetapan Faraday, bukan kebetulan: 1 eV adalah $e$ × 1 V, dan satu mol-nya adalah $N_Ae$ × 1 V.

### Hubungan medan dan potensial

Medan menunjuk ke arah potensial **turun** paling curam, dan besarnya adalah laju penurunan itu:

$$
\boxed{E = -\frac{dV}{dx}; \qquad \text{medan seragam: } E = \frac{\Delta V}{d}} \qquad \text{(12.19)}
$$

Itu sebabnya satuan medan boleh ditulis V/m. Permukaan yang semua titiknya berpotensial sama disebut **permukaan ekuipotensial**; garis medan selalu tegak lurus padanya. Seluruh konduktor dalam kesetimbangan berada pada satu potensial.

::: {.contoh}
**Contoh 12.26 · Potensial muatan titik**

(a) Berapa potensial pada jarak 30 cm dari muatan +5,0 nC? (b) Berapa usaha yang harus kita lakukan untuk membawa muatan +2,0 μC dari tempat yang sangat jauh ke titik itu?

**Penyelesaian.**

(a) $V = \dfrac{(8{,}988 \times 10^9)(5{,}0 \times 10^{-9})}{0{,}30} = 150$ V.

(b) $W = qV = (2{,}0 \times 10^{-6})(150) = 3{,}0 \times 10^{-4}$ J.

**Memahami hasil.** Bandingkan dengan Contoh 12.11: medan di titik yang sama 500 N/C. Potensial dan medan adalah dua cara memerikan hal yang sama.
:::

::: {.contoh}
**Contoh 12.27 · Potensial oleh beberapa muatan**

Muatan +2,0 nC berjarak 0,30 m dari titik P, dan muatan −3,0 nC berjarak 0,40 m dari P. Berapa potensial di P?

**Penyelesaian.**

$$
V = (8{,}988 \times 10^9)\left[\frac{2{,}0 \times 10^{-9}}{0{,}30} - \frac{3{,}0 \times 10^{-9}}{0{,}40}\right] = 59{,}9 - 67{,}4 = -7{,}5\ \text{V}.
$$

**Memahami hasil.** Tidak perlu tahu arah-arahnya; potensial dijumlahkan sebagai bilangan biasa. Untuk medan di P, kita harus menguraikan vektor.
:::

::: {.contoh}
**Contoh 12.28 · Energi atom hidrogen**

Elektron atom hidrogen berjarak rata-rata 0,0529 nm dari proton. (a) Berapa energi potensial listriknya? (b) Energi kinetik elektron itu setengah besar energi potensialnya. Berapa energi totalnya?

**Penyelesaian.**

(a) $U = -\dfrac{ke^2}{r} = -\dfrac{1{,}440\ \text{eV·nm}}{0{,}0529\ \text{nm}} = -27{,}2$ eV.

(b) $K = 13{,}6$ eV, jadi $E = K + U = -13{,}6$ eV.

**Memahami hasil.** Energi total negatif berarti elektron terikat. Untuk melepasnya diperlukan 13,6 eV, yaitu energi ionisasi hidrogen yang terukur: 1312 kJ/mol. Dengan $ke^2 = 1{,}440$ eV·nm, hitungan skala atom menjadi satu baris.
:::

::: {.contoh}
**Contoh 12.29 · Partikel yang dipercepat tegangan**

(a) Elektron dipercepat dari diam melalui beda potensial 1000 V. Berapa energi kinetik dan kelajuannya? (b) Ulangi untuk proton.

**Penyelesaian.**

(a) $K = eV = 1000$ eV $= 1{,}602 \times 10^{-16}$ J. $v = \sqrt{\dfrac{2K}{m}} = \sqrt{\dfrac{2(1{,}602 \times 10^{-16})}{9{,}109 \times 10^{-31}}} = 1{,}9 \times 10^7$ m/s.

(b) Energi kinetiknya sama, 1000 eV. $v = \sqrt{\dfrac{2(1{,}602 \times 10^{-16})}{1{,}673 \times 10^{-27}}} = 4{,}4 \times 10^5$ m/s.

**Memahami hasil.** Tegangan yang sama memberi **energi** yang sama kepada partikel bermuatan sama, tetapi kelajuan yang sangat berbeda. Spektrometer massa waktu-terbang memanfaatkannya: semua ion dipercepat dengan tegangan yang sama, lalu yang ringan tiba lebih dulu di detektor.
:::

::: {.contoh}
**Contoh 12.30 · Medan dari tegangan**

(a) Dua pelat sejajar berjarak 3,0 mm dihubungkan ke baterai 12 V. Berapa medan di antaranya? (b) Beda potensial antara sisi dalam dan sisi luar membran sel 70 mV, dan tebal membran 7,0 nm. Berapa medan di dalam membran?

**Penyelesaian.**

(a) $E = \dfrac{12}{3{,}0 \times 10^{-3}} = 4{,}0 \times 10^3$ V/m.

(b) $E = \dfrac{0{,}070}{7{,}0 \times 10^{-9}} = 1{,}0 \times 10^7$ V/m.

**Memahami hasil.** Tegangan sekecil 70 mV, karena bekerja pada jarak yang sangat pendek, menghasilkan medan tiga kali medan tembus udara. Protein saluran ion di dalam membran merasakan medan raksasa ini, dan membuka atau menutup ketika medan itu berubah. Begitulah sel saraf bekerja.
:::

::: {.contoh}
**Contoh 12.31 · Jarak terdekat ke inti**

Partikel alfa (muatan $+2e$) berenergi kinetik 5,0 MeV ditembakkan lurus ke inti emas (muatan $+79e$). Seberapa dekat ia sampai sebelum berbalik?

**Penyelesaian.** Di titik terdekat, seluruh energi kinetik telah menjadi energi potensial:

$$
K = \frac{k(2e)(79e)}{r} \quad\Longrightarrow\quad r = \frac{(2)(79)(1{,}440\ \text{eV·nm})}{5{,}0 \times 10^6\ \text{eV}} = 4{,}6 \times 10^{-5}\ \text{nm} = 46\ \text{fm}.
$$

**Memahami hasil.** Jarak itu sepuluh ribu kali lebih kecil daripada atom. Dari percobaan seperti ini, pada tahun 1911 Ernest Rutherford menyimpulkan bahwa muatan positif atom terpusat di **inti** yang sangat kecil. Hitungan ini pemakaian langsung kekekalan energi, seperti bola yang dilempar menaiki bukit.
:::

::: {.contoh}
**Contoh 12.32 · Energi sepasang ion**

Dalam molekul NaCl berfasa gas, jarak antarion 0,236 nm. (a) Berapa energi potensial listrik pasangan ion itu, dalam eV dan kJ/mol? (b) Membentuk Na⁺ dari Na memerlukan 5,14 eV; membentuk Cl⁻ dari Cl melepas 3,61 eV. Berapa energi yang dilepas ketika atom Na dan atom Cl netral bergabung menjadi pasangan ion?

**Penyelesaian.**

(a) $U = -\dfrac{1{,}440}{0{,}236} = -6{,}10$ eV, atau $(-6{,}10)(96{,}49) = -589$ kJ/mol.

(b) Memindahkan elektron dari Na ke Cl **memerlukan** $5{,}14 - 3{,}61 = 1{,}53$ eV. Jadi energi bersihnya $1{,}53 - 6{,}10 = -4{,}57$ eV.

**Memahami hasil.** Nilai terukur energi ikatan NaCl gas 4,27 eV; selisihnya adalah gaya tolak jarak dekat antarawan elektron, yang kita abaikan. Perhatikan urutan logikanya: memindahkan elektron dari natrium ke klorin **merugi**; ikatan ion terbentuk hanya karena tarikan Coulomb antara kedua ion membayar kerugian itu berkali-kali lipat. "Natrium ingin melepas elektron" adalah ungkapan yang menyesatkan.
:::

::: {.contoh}
**Contoh 12.33 · Energi kilat**

Sambaran petir memindahkan muatan 20 C melalui beda potensial $1{,}0 \times 10^8$ V. Berapa energi yang dilepas?

**Penyelesaian.** $U = QV = (20)(1{,}0 \times 10^8) = 2{,}0 \times 10^9$ J.

**Memahami hasil.** Dua gigajoule, setara 560 kWh, kira-kira pemakaian listrik sebuah rumah selama dua bulan. Tetapi energi itu dilepas dalam sepersekian milidetik, sebagian besar menjadi kalor, cahaya, dan bunyi; menangkapnya tidak praktis.
:::

::: {.kuis}
**Kuis cepat 12.6**

Elektron dilepas dari diam di suatu titik. Apakah ia bergerak ke potensial yang lebih tinggi atau lebih rendah? Apa yang terjadi pada energi potensialnya?
:::

## 12.7 Kapasitor

### Menyimpan muatan

**Kapasitor** adalah sepasang konduktor yang dipisahkan isolator. Jika dihubungkan ke baterai, satu konduktor memperoleh muatan $+Q$ dan yang lain $-Q$. Muatan itu sebanding dengan tegangan:

$$
\boxed{Q = CV} \qquad \text{(12.20)}
$$

Tetapan $C$ disebut **kapasitansi**, satuannya **farad** (F = C/V). Satu farad sangat besar; kapasitor biasa berukuran pikofarad sampai mikrofarad.

Untuk kapasitor pelat sejajar seluas $A$ berjarak $d$, dari (12.10) dan (12.19):

$$
\boxed{C = \frac{\varepsilon_0A}{d}} \qquad \text{(12.21)}
$$

Kapasitansi hanya bergantung pada bentuk dan ukuran, tidak pada muatan atau tegangannya. Pelat luas dan celah sempit memberi kapasitansi besar.

### Energi yang tersimpan

Memuati kapasitor memerlukan usaha, dan usaha itu tersimpan sebagai energi potensial:

$$
\boxed{U = \tfrac12QV = \tfrac12CV^2 = \frac{Q^2}{2C}} \qquad \text{(12.22)}
$$

Faktor setengah muncul karena muatan dipindahkan sedikit demi sedikit melawan tegangan yang tumbuh dari nol sampai $V$. Energi itu berada di dalam **medan listrik** di antara pelat, dengan rapat energi

$$
u = \tfrac12\varepsilon_0E^2 . \qquad \text{(12.23)}
$$

### Gabungan kapasitor

$$
\boxed{\text{paralel: } C = C_1 + C_2 + \dots \qquad \text{seri: } \frac1C = \frac1{C_1} + \frac1{C_2} + \dots} \qquad \text{(12.24)}
$$

| | Paralel | Seri |
|---|---|---|
| Yang sama | tegangan | muatan |
| Yang terbagi | muatan | tegangan |
| Hasil | lebih besar daripada yang terbesar | lebih kecil daripada yang terkecil |

Susunan paralel seperti memperluas pelat; susunan seri seperti memperlebar celah. (Aturannya terbalik dibandingkan hambatan, Bab 13.)

::: {.contoh}
**Contoh 12.34 · Kapasitor pelat sejajar**

Dua pelat seluas 100 cm² dipisahkan udara setebal 1,0 mm. (a) Berapa kapasitansinya? (b) Berapa muatannya jika dihubungkan ke 12 V? (c) Berapa luas pelat yang diperlukan untuk kapasitansi 1,0 F pada jarak yang sama?

**Penyelesaian.**

(a) $C = \dfrac{(8{,}854 \times 10^{-12})(0{,}0100)}{1{,}0 \times 10^{-3}} = 8{,}9 \times 10^{-11}$ F $= 89$ pF.

(b) $Q = CV = (8{,}9 \times 10^{-11})(12) = 1{,}1 \times 10^{-9}$ C.

(c) $A = \dfrac{Cd}{\varepsilon_0} = \dfrac{(1{,}0)(1{,}0 \times 10^{-3})}{8{,}854 \times 10^{-12}} = 1{,}1 \times 10^8\ \text{m}^2$.

**Memahami hasil.** Hasil (c) adalah 113 km², seluas sebuah kota. Kapasitor besar hanya mungkin dengan celah yang sangat sempit dan bahan dielektrik (subbab 12.8).
:::

::: {.contoh}
**Contoh 12.35 · Defibrilator**

Kapasitor defibrilator 70 μF dimuati sampai 5000 V. (a) Berapa energi yang tersimpan? (b) Jika dilepas dalam 5,0 ms, berapa daya rata-ratanya?

**Penyelesaian.**

(a) $U = \tfrac12CV^2 = \tfrac12(70 \times 10^{-6})(5000)^2 = 875$ J.

(b) $P = \dfrac{875}{5{,}0 \times 10^{-3}} = 1{,}8 \times 10^5$ W.

**Memahami hasil.** Energinya tidak besar, setara mengangkat orang setinggi satu meter. Kegunaan kapasitor adalah melepas energi itu dengan **sangat cepat**: 175 kW selama sekejap, sesuatu yang tidak sanggup dilakukan baterai. Lampu kilat kamera bekerja dengan asas yang sama.
:::

::: {.contoh}
**Contoh 12.36 · Gabungan kapasitor**

Kapasitor 2,0 μF dan 4,0 μF disusun paralel, lalu gabungan itu diseri dengan kapasitor 3,0 μF. Susunan dihubungkan ke baterai 12 V. Tentukan kapasitansi pengganti, muatan, dan tegangan pada tiap bagian.

**Penyelesaian.** Paralel: $2{,}0 + 4{,}0 = 6{,}0$ μF. Seri dengan 3,0 μF:

$$
C = \frac{(6{,}0)(3{,}0)}{6{,}0 + 3{,}0} = 2{,}0\ \mu\text{F}.
$$

Muatan yang ditarik dari baterai: $Q = (2{,}0)(12) = 24$ μC. Muatan itu sama pada kedua bagian yang seri. Tegangan pada 3,0 μF: $\dfrac{24}{3{,}0} = 8{,}0$ V. Tegangan pada gabungan paralel: $\dfrac{24}{6{,}0} = 4{,}0$ V.

Pada 4,0 V: kapasitor 2,0 μF memuat 8,0 μC dan kapasitor 4,0 μF memuat 16 μC.

**Memahami hasil.** $8{,}0 + 4{,}0 = 12$ V, dan $8{,}0 + 16 = 24$ μC. Pada susunan seri, kapasitor yang lebih **kecil** mendapat tegangan lebih besar.
:::

::: {.contoh}
**Contoh 12.37 · Menarik pelat kapasitor**

Kapasitor pelat sejajar dimuati lalu dilepas dari baterai. Kemudian jarak pelatnya dijadikan dua kali. Apa yang terjadi pada muatan, kapasitansi, tegangan, medan, dan energinya?

**Penyelesaian.**

| Besaran | Perubahan | Alasan |
|---|---|---|
| Muatan | tetap | terisolasi, tidak ada jalan keluar |
| Kapasitansi | setengah | $C = \varepsilon_0A/d$ |
| Tegangan | dua kali | $V = Q/C$ |
| Medan | tetap | $E = \sigma/\varepsilon_0$, rapat muatan tetap |
| Energi | dua kali | $U = Q^2/2C$ |

**Memahami hasil.** Dari mana tambahan energinya? Dari usaha yang kita lakukan untuk menarik pelat-pelat itu melawan gaya tarik di antara keduanya. Medannya tetap, tetapi sekarang mengisi volume dua kali lebih besar, sesuai dengan rapat energi (12.23).
:::

::: {.contoh}
**Contoh 12.38 · Membran sel sebagai kapasitor**

Membran sel adalah lapisan lemak penyekat setebal 3,0 nm ($\kappa = 3{,}0$; lihat subbab 12.8) yang memisahkan dua larutan penghantar. (a) Berapa kapasitansinya tiap satuan luas? (b) Untuk sel bulat berjari-jari 10 μm dengan tegangan membran 70 mV, berapa muatan pada tiap sisi, dan berapa ion bermuatan tunggal itu? (c) Sel itu memuat ion K⁺ berkonsentrasi 0,150 mol/L. Berapa bagian ion yang harus berpindah untuk membangun tegangan tersebut?

**Penyelesaian.**

(a) $\dfrac CA = \dfrac{\kappa\varepsilon_0}{d} = \dfrac{(3{,}0)(8{,}854 \times 10^{-12})}{3{,}0 \times 10^{-9}} = 8{,}9 \times 10^{-3}\ \text{F/m}^2$, atau 0,89 μF/cm².

(b) Luas sel: $4\pi(1{,}0 \times 10^{-5})^2 = 1{,}26 \times 10^{-9}\ \text{m}^2$. $C = 1{,}1 \times 10^{-11}$ F. $Q = CV = 7{,}8 \times 10^{-13}$ C, yaitu $4{,}9 \times 10^6$ ion.

(c) Volume sel $4{,}19 \times 10^{-15}\ \text{m}^3 = 4{,}19 \times 10^{-12}$ L, memuat $(0{,}150)(4{,}19 \times 10^{-12})(6{,}022 \times 10^{23}) = 3{,}8 \times 10^{11}$ ion K⁺. Bagiannya: $1{,}3 \times 10^{-5}$.

**Memahami hasil.** Nilai terukur kapasitansi membran sekitar 1 μF/cm² untuk hampir semua sel. Hasil (c) adalah hal penting dalam fisiologi: tegangan membran dibangun oleh perpindahan hanya seperseratus ribu ion. Konsentrasi di dalam dan di luar sel praktis tidak berubah ketika sel saraf menembak.
:::

::: {.kuis}
**Kuis cepat 12.7**

Dua kapasitor identik dapat disusun seri atau paralel pada baterai yang sama. Susunan mana yang menyimpan energi lebih besar, dan berapa kali?
:::

## 12.8 Dielektrik

### Isolator di antara pelat

Faraday menemukan bahwa jika ruang di antara pelat kapasitor diisi bahan isolator, kapasitansinya naik dengan faktor tertentu yang khas bagi bahan itu:

$$
\boxed{C = \kappa C_0 = \frac{\kappa\varepsilon_0A}{d}} \qquad \text{(12.25)}
$$

$\kappa$ adalah **tetapan dielektrik** (atau permitivitas relatif, $\varepsilon_r$), dan bahannya disebut **dielektrik**.

| Bahan | $\kappa$ | Bahan | $\kappa$ |
|---|---|---|---|
| Hampa | 1 (tepat) | Mika | 5,4 |
| Udara | 1,0006 | Etanol | 24 |
| Heksana | 1,9 | Metanol | 33 |
| Teflon | 2,1 | **Air (25 °C)** | **78,5** |
| Benzena | 2,3 | Es (−5 °C) | 95 |
| Kertas | 3,5 | Barium titanat | > 1000 |

### Asal molekulnya

Medan di antara pelat **memolarisasi** molekul dielektrik (Gambar 12.7), dengan dua cara:

- **Molekul polar** (air, etanol), yang memiliki dipol tetap, berputar sehingga cenderung searah medan.
- **Molekul tak polar** (heksana, benzena): awan elektronnya sedikit bergeser terhadap inti, membentuk dipol **terimbas**.

Dipol-dipol yang terjajar itu menghasilkan lapisan muatan pada kedua permukaan dielektrik, berlawanan tanda dengan muatan pelat di dekatnya. Akibatnya, medan di dalam dielektrik **melemah** menjadi $1/\kappa$ kali:

$$
\boxed{E = \frac{E_0}{\kappa}} \qquad \text{(12.26)}
$$

Zat cair polar memiliki $\kappa$ besar karena dipol tetapnya dapat berputar bebas. Air luar biasa: molekulnya kecil, dipolnya besar, dan ikatan hidrogen membuat molekul-molekulnya berputar bersama-sama.

### Hukum Coulomb di dalam pelarut

Bagi kimia, akibat terpenting adalah ini. Gaya dan energi antara dua muatan yang terbenam dalam dielektrik melemah dengan faktor yang sama:

$$
\boxed{F = \frac{k\lvert q_1q_2\rvert}{\kappa r^2}, \qquad U = \frac{kq_1q_2}{\kappa r}} \qquad \text{(12.27)}
$$

Di dalam air, gaya antara dua ion hampir **delapan puluh kali lebih lemah** daripada di ruang hampa.

::: {.contoh}
**Contoh 12.39 · Mengapa garam larut dalam air**

Dalam kristal NaCl, ion Na⁺ dan Cl⁻ yang bertetangga berjarak 0,282 nm. (a) Berapa energi untuk memisahkan sepasang ion itu di ruang hampa, dan berapa kali $k_BT$ pada 298 K? (b) Ulangi jika pasangan itu berada di dalam air ($\kappa = 78{,}5$). (c) Apa artinya bagi kelarutan?

**Penyelesaian.** $k_BT = 0{,}0257$ eV.

(a) $\lvert U\rvert = \dfrac{1{,}440}{0{,}282} = 5{,}1$ eV, yaitu $\dfrac{5{,}1}{0{,}0257} = 200\,k_BT$.

(b) $\lvert U\rvert = \dfrac{5{,}1}{78{,}5} = 0{,}065$ eV, yaitu $2{,}5\,k_BT$.

(c) Peluang gerak termal menyediakan energi itu sebanding dengan faktor Boltzmann. Di ruang hampa: $e^{-200} \approx 10^{-87}$, mustahil. Di dalam air: $e^{-2{,}5} = 0{,}08$, biasa saja.

**Memahami hasil.** Inilah jawaban pertanyaan pembuka bab. Air tidak memutus ikatan ion dengan paksa; air **melemahkan gaya Coulomb** delapan puluh kali, sehingga ikatan yang tadinya dua ratus kali energi termal menjadi hanya beberapa kali energi termal. Guncangan termal biasa, ditambah keuntungan entropi karena ion-ion tersebar (subbab 11.9), sudah cukup untuk menceraikan kristal.

Gambaran molekulnya (Gambar 12.8): tiap ion dikelilingi molekul-molekul air yang menghadapkan ujung berlawanan tandanya. Selubung hidrasi itu menutupi sebagian muatan ion. Tetapan dielektrik adalah cara ringkas untuk menghitung akibat rata-ratanya. Dalam heksana ($\kappa = 1{,}9$), energinya masih $100\,k_BT$, dan garam tidak larut: "sejenis melarutkan sejenis".
:::

::: {.contoh}
**Contoh 12.40 · Kapasitor berisi mika**

Kapasitor udara 89 pF (Contoh 12.34) diisi mika. (a) Berapa kapasitansinya? (b) Jika kapasitor tetap terhubung ke baterai 12 V selama mika dimasukkan, apa yang terjadi pada muatan dan energinya?

**Penyelesaian.**

(a) $C = (5{,}4)(89) = 480$ pF.

(b) Tegangan tetap 12 V. Muatan menjadi 5,4 kali ($Q = CV$), dan energi menjadi 5,4 kali ($U = \tfrac12CV^2$).

**Memahami hasil.** Baterai memasok muatan tambahan, karena dielektrik menetralkan sebagian medan dan pelat dapat menampung lebih banyak muatan pada tegangan yang sama. Dielektrik juga menahan medan tembus yang lebih tinggi daripada udara dan menjaga pelat tetap terpisah pada jarak sangat kecil; tiga keuntungan sekaligus.
:::

::: {.contoh}
**Contoh 12.41 · Jarak Bjerrum**

Jarak ketika energi Coulomb dua ion bermuatan tunggal sama dengan $k_BT$ disebut **jarak Bjerrum**. Hitung pada 298 K untuk (a) ruang hampa; (b) air; (c) etanol.

**Penyelesaian.** Dari $\dfrac{ke^2}{\kappa\ell} = k_BT$:

$$
\ell = \frac{ke^2}{\kappa k_BT} = \frac{1{,}440\ \text{eV·nm}}{\kappa(0{,}0257\ \text{eV})} = \frac{56\ \text{nm}}{\kappa} .
$$

(a) 56 nm. (b) $\dfrac{56}{78{,}5} = 0{,}71$ nm. (c) $\dfrac{56}{24} = 2{,}3$ nm.

**Memahami hasil.** Lebih dekat daripada jarak ini, tarikan listrik mengalahkan gerak termal dan ion-ion cenderung berpasangan; lebih jauh, mereka bebas. Dalam air jarak itu hanya dua kali ukuran ion, sehingga garam terurai hampir sempurna. Dalam pelarut ber-$\kappa$ rendah, ion-ion berpasangan dan elektrolit menjadi "lemah". Jarak Bjerrum adalah titik awal teori larutan elektrolit Debye–Hückel.
:::

::: {.contoh}
**Contoh 12.42 · Superkapasitor**

Pada permukaan elektrode dalam larutan elektrolit terbentuk **lapisan ganda listrik**: muatan pada elektrode dan lapisan ion berlawanan tanda di larutan, terpisah sekitar 0,50 nm, dengan $\kappa \approx 10$ di celah itu. (a) Berapa kapasitansinya tiap m²? (b) Karbon aktif memiliki luas permukaan 1000 m² tiap gram. Berapa kapasitansi tiap gram?

**Penyelesaian.**

(a) $\dfrac CA = \dfrac{(10)(8{,}854 \times 10^{-12})}{0{,}50 \times 10^{-9}} = 0{,}18\ \text{F/m}^2$.

(b) $(0{,}18)(1000) = 180$ F/g.

**Memahami hasil.** Seratus delapan puluh farad dalam satu gram, padahal Contoh 12.34 memerlukan pelat seluas kota untuk satu farad. Rahasianya dua: celah setebal satu molekul dan luas permukaan yang sangat besar. Lapisan ganda yang sama ada pada setiap elektrode di elektrokimia dan pada permukaan setiap partikel koloid.
:::

::: {.kuis}
**Kuis cepat 12.8**

Kapasitor dimuati lalu **dilepas** dari baterai, kemudian dielektrik dimasukkan. Apa yang terjadi pada tegangan dan energinya?
:::


## Sebelum menyerahkan, periksa sendiri
- Semua adegan di daftar ada, urutan dan id sesuai.
- Total narasi 5.400–6.600 karakter; setiap baris punya `# visual:`.
- Setiap sorotan muncul persis di teksnya; tidak ada angka/simbol yang ditulis sebagai angka di teks narasi.
- Semua angka sama dengan kutipan buku; hitungan baru dicek ulang.
- File `bagian-3.txt` sudah dibuat dan tautannya diberikan.
