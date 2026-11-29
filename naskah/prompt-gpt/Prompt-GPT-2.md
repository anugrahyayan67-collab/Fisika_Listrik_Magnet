# Tugas: tulis naskah narasi Bagian 2 — "Medan listrik dan hukum Gauss"

> **Cara menyerahkan hasil (wajib):** setelah selesai, **buat file teks yang bisa diunduh bernama `bagian-2.txt`** berisi seluruh hasil (blok kode Python + bagian "Cek angka"), lalu beri tautan unduhnya di akhir jawaban. Tampilkan juga isinya di chat. Jangan memotong atau meringkas isi file.

Kamu adalah penulis naskah video edukasi fisika berbahasa Indonesia. Kerjakan dengan teliti; hasilmu akan diperiksa dan direvisi oleh editor (hitungan dicek ulang, kalimat yang lemah ditulis ulang).

## Konteks video
- Judul seri: Fisika Umum versi lengkap untuk mahasiswa S1 Kimia (UNESA). Video ini: **"Listrik" — Bab 12 Listrik Statis dan Bab 13 Listrik Dinamis**, total ±70 menit, 7 bagian. Kamu menulis **Bagian 2 saja** (subbab 12.3, 12.4, 12.5, 12.10). Pembuka video, judul, dan rangkuman akhir ditulis orang lain — jangan dibuat.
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
- **Panjang Bagian 2: ±6.000 karakter narasi total (boleh 5.400–6.600)**, kira-kira 40–55 baris, dibagi merata ke adegan.

## Adegan yang harus ditulis (urutan & id tetap)
1. id `field` — **Dari gaya ke medan**: muatan uji, E = F/q, satuan N/C; Contoh 12.11, 12.12
2. id `fieldlines` — **Garis medan**: aturan menggambar, rapat = kuat, + ke −; Contoh 12.13 titik bermedan nol
3. id `dipole` — **Dipol listrik**: p = qd, torsi di medan seragam, medan jauh ∝ 1/r³; Contoh 12.14 medan dalam atom, 12.15–12.16 molekul air (kT vs pE)
4. id `motion` — **Gerak muatan dalam medan**: pelat sejajar, a = qE/m, lintasan parabola; Contoh 12.17, 12.18, Millikan 12.19, ion dalam larutan 12.20
5. id `flux` — **Fluks listrik**: Φ = EA cos θ, permukaan tertutup; Contoh 12.21
6. id `gauss` — **Hukum Gauss**: Φ = Q/ε₀, bola, kawat panjang, bidang; Contoh 12.22, 12.23 inti atom, 12.24
7. id `conductorE` — **Konduktor dalam kesetimbangan**: E = 0 di dalam, muatan di permukaan, sangkar Faraday; Contoh 12.25
8. id `spread` — **Medan dari muatan tersebar**: ide dq & integral; cincin (komponen saling meniadakan), cakram → bidang tak hingga; Contoh 12.48 singkat

## Format keluaran (WAJIB persis)
Satu blok kode Python saja, berisi daftar pemanggilan `S(...)` dipisah koma. Tidak ada teks lain di dalam blok. Contoh:

```python
S("coulomb", "Hukum Coulomb", "build", [
    L("Sekarang kita ukur seberapa kuat dua muatan saling mendorong.", ["seberapa kuat"]),  # visual: dua bola bermuatan di neraca puntir, benang memuntir
    L("Coulomb menemukan: gaya sebanding dengan hasil kali kedua muatan, dan berbanding terbalik dengan kuadrat jaraknya.", ["kuadrat jaraknya"], 1.0),  # visual: kartu rumus F = k q1 q2 / r² muncul; r digandakan → panah gaya mengecil jadi seperempat
], part=2),
```

- `S(id, judul_adegan, mood, [baris...], part=2)` — mood salah satu: "wonder", "build", "tension", "bright", "resolve".
- `L(teks, [sorotan], jeda)` — sorotan = 1–2 frasa yang **persis** ada di teks (kata kunci subtitle). Jeda opsional: biarkan kosong (0,7 detik) atau 1.0 setelah hasil penting/akhir contoh.
- **Setiap baris wajib diberi komentar `# visual: ...`** yang menjelaskan apa yang tampil/bergerak di layar saat kalimat itu dibacakan (benda apa, bergerak bagaimana, kartu rumus apa, angka mana yang disorot). Visual harus *menjelaskan*, bukan hiasan.
- Rumus di komentar visual boleh ditulis dengan simbol biasa (F = k q₁q₂/r², E = F/q₀).

Setelah blok kode, tulis bagian **"Cek angka"**: daftar setiap angka hasil hitung yang kamu pakai, dengan perhitungannya singkat (misalnya `F = 8,99e9 × 1e-6 × 2e-6 / 0,03² = 20 N`).

## Kutipan buku (sumber materi & angka — patuhi)
## 12.3 Medan listrik

### Dari gaya ke medan

Bagaimana satu muatan "tahu" ada muatan lain di kejauhan? Michael Faraday menjawab dengan gagasan **medan**: setiap muatan mengubah ruang di sekitarnya, dan muatan lain merasakan perubahan itu di tempatnya sendiri. **Medan listrik** di suatu titik adalah gaya tiap satuan muatan yang akan dialami muatan uji positif di titik itu:

$$
\boxed{\vec E = \frac{\vec F}{q}, \qquad \vec F = q\vec E} \qquad \text{(12.5)}
$$

Satuannya N/C, sama dengan V/m. Muatan positif didorong **searah** medan; muatan negatif didorong **berlawanan** arah medan.

Medan oleh muatan titik $Q$ pada jarak $r$:

$$
\boxed{E = \frac{k\lvert Q\rvert}{r^2}} \qquad \text{(12.6)}
$$

arahnya menjauhi muatan positif dan menuju muatan negatif. Medan oleh banyak muatan adalah jumlah vektor medan masing-masing.

| Tempat | Medan (N/C) |
|---|---|
| Kabel listrik rumah | $10^{-2}$ |
| Atmosfer cuaca cerah | 100 |
| Dekat balon yang digosok | $10^3$ |
| Udara mulai memercik (tembus) | $3 \times 10^6$ |
| Membran sel | $10^7$ |
| Pada elektron dalam atom hidrogen | $5 \times 10^{11}$ |

### Garis medan

Medan digambarkan dengan **garis medan** (Gambar 12.2):

- garis medan keluar dari muatan positif dan masuk ke muatan negatif;
- arah medan di suatu titik adalah arah garis singgung di titik itu;
- makin rapat garisnya, makin kuat medannya;
- garis medan tidak pernah berpotongan.

### Dipol listrik

Sepasang muatan $+q$ dan $-q$ yang terpisah sejauh $d$ disebut **dipol listrik**. Ukurannya adalah **momen dipol**:

$$
\boxed{p = qd} \qquad \text{(12.7)}
$$

berarah dari muatan negatif ke muatan positif. (Kimiawan sering menggambar anak panahnya terbalik, dari $\delta+$ ke $\delta-$; besarnya sama.) Satuan SI-nya C·m; satuan yang lazim untuk molekul adalah **debye**: 1 D $= 3{,}336 \times 10^{-30}$ C·m.

Dipol netral secara keseluruhan, tetapi tetap menghasilkan medan, karena kedua muatannya tidak berimpit. Jauh dari dipol, pada sumbunya:

$$
E \approx \frac{2kp}{r^3} . \qquad \text{(12.8)}
$$

Medan dipol melemah sebagai $1/r^3$, lebih cepat daripada medan muatan tunggal, karena dari jauh kedua muatan hampir saling meniadakan.

Dipol dalam medan luar mengalami torsi yang memutarnya agar sejajar medan, dan energi potensialnya

$$
U = -pE\cos\theta . \qquad \text{(12.9)}
$$

Paling rendah ketika dipol searah medan ($\theta = 0$).

### Medan seragam

Di antara dua pelat sejajar yang bermuatan sama besar dan berlawanan tanda, medannya **seragam**: sama besar dan sama arah di semua titik (jauh dari tepi). Jika rapat muatan pelat $\sigma$ (C/m²):

$$
\boxed{E = \frac{\sigma}{\varepsilon_0}} \qquad \text{(12.10)}
$$

::: {.contoh}
**Contoh 12.11 · Medan muatan titik**

(a) Berapa medan listrik pada jarak 30 cm dari muatan +5,0 nC? (b) Berapa gaya pada elektron yang diletakkan di sana?

**Penyelesaian.**

(a) $E = \dfrac{(8{,}988 \times 10^9)(5{,}0 \times 10^{-9})}{(0{,}30)^2} = 500$ N/C, menjauhi muatan.

(b) $F = eE = (1{,}602 \times 10^{-19})(500) = 8{,}0 \times 10^{-17}$ N, **menuju** muatan itu.

**Memahami hasil.** Medan ada di titik itu, ada elektron atau tidak. Elektron, yang negatif, didorong melawan arah medan.
:::

::: {.contoh}
**Contoh 12.12 · Medan di antara dua muatan**

Muatan +6,0 nC dan −6,0 nC terpisah 10 cm. Berapa medan di titik tengahnya?

**Penyelesaian.** Di titik tengah, medan oleh muatan positif menjauhinya, yaitu menuju muatan negatif; medan oleh muatan negatif juga menuju muatan negatif. Keduanya searah:

$$
E = 2 \times \frac{(8{,}988 \times 10^9)(6{,}0 \times 10^{-9})}{(0{,}050)^2} = 4{,}3 \times 10^4\ \text{N/C}.
$$

**Memahami hasil.** Jika kedua muatan sejenis, medan di tengah nol. Untuk dipol, medan di tengah justru paling tegas arahnya, dari positif ke negatif.
:::

::: {.contoh}
**Contoh 12.13 · Titik bermedan nol**

Muatan +9,0 nC berada di $x = 0$ dan −4,0 nC di $x = 10$ cm. Di mana medannya nol?

**Penyelesaian.** Di antara keduanya, kedua medan searah, jadi tidak mungkin nol. Titik itu harus di luar, di sisi muatan yang lebih kecil. Misalkan jaraknya $s$ di sebelah kanan muatan negatif:

$$
\frac{9{,}0}{(0{,}10 + s)^2} = \frac{4{,}0}{s^2} \quad\Longrightarrow\quad \frac{0{,}10 + s}{s} = 1{,}5 \quad\Longrightarrow\quad s = 0{,}20\ \text{m}.
$$

Jadi di $x = 30$ cm.

**Memahami hasil.** Di sana, muatan besar yang jauh dan muatan kecil yang dekat memberi medan sama besar dan berlawanan arah.
:::

::: {.contoh}
**Contoh 12.14 · Medan di dalam atom**

Berapa medan listrik yang dihasilkan proton pada jarak $5{,}29 \times 10^{-11}$ m, tempat elektron atom hidrogen berada?

**Penyelesaian.**

$$
E = \frac{ke}{r^2} = \frac{(8{,}988 \times 10^9)(1{,}602 \times 10^{-19})}{(5{,}29 \times 10^{-11})^2} = 5{,}1 \times 10^{11}\ \text{N/C}.
$$

**Memahami hasil.** Ini seratus ribu kali medan yang membuat udara memercik. Medan laboratorium terkuat pun hanya gangguan kecil bagi atom, dan itu sebabnya atom begitu mantap. Hanya laser berdenyut sangat kuat yang dapat menandingi medan ini dan mengoyak elektron dari atom.
:::

::: {.contoh}
**Contoh 12.15 · Medan molekul air**

Momen dipol molekul air 1,85 D. (a) Nyatakan dalam C·m. (b) Berapa medan pada sumbu dipol, pada jarak 0,30 nm, kira-kira jarak molekul tetangga?

**Penyelesaian.**

(a) $p = (1{,}85)(3{,}336 \times 10^{-30}) = 6{,}17 \times 10^{-30}$ C·m.

(b) $E \approx \dfrac{2kp}{r^3} = \dfrac{2(8{,}988 \times 10^9)(6{,}17 \times 10^{-30})}{(0{,}30 \times 10^{-9})^3} = 4{,}1 \times 10^9$ N/C.

**Memahami hasil.** Molekul air netral, tetapi tetangga terdekatnya merasakan medan miliaran N/C. Inilah asal gaya antarmolekul yang kuat dalam air. Pada jarak sedekat ini rumus medan jauh hanya taksiran, tetapi ordenya benar.
:::

::: {.contoh}
**Contoh 12.16 · Dapatkah medan luar menjajarkan molekul air?**

Molekul air berada dalam medan $1{,}0 \times 10^6$ N/C, medan yang kuat menurut ukuran laboratorium. Bandingkan energi penjajaran $pE$ dengan energi termal $k_BT$ pada 298 K.

**Penyelesaian.**

$pE = (6{,}17 \times 10^{-30})(1{,}0 \times 10^6) = 6{,}2 \times 10^{-24}$ J. $k_BT = 4{,}11 \times 10^{-21}$ J.

$$
\frac{pE}{k_BT} = 1{,}5 \times 10^{-3} .
$$

**Memahami hasil.** Gerak termal menang telak; molekul hampir tetap berarah acak, dengan hanya sedikit kecenderungan searah medan. Tetapi di dekat ion, medannya ribuan kali lebih kuat (Contoh 12.15), dan di sana molekul air **benar-benar** terjajar. Itulah hidrasi.
:::

::: {.kuis}
**Kuis cepat 12.3**

Garis-garis medan di suatu daerah sejajar dan sama rapat. Apa yang dapat dikatakan tentang medan di daerah itu?
:::

## 12.4 Gerak muatan dalam medan listrik

Partikel bermuatan $q$ dan bermassa $m$ dalam medan $\vec E$ mengalami gaya $q\vec E$ dan percepatan

$$
\boxed{\vec a = \frac{q\vec E}{m}} \qquad \text{(12.11)}
$$

Dalam medan **seragam**, percepatannya tetap, dan semua rumus gerak berpercepatan tetap dari Bab 2 berlaku, termasuk gerak parabola. Bedanya dengan gravitasi: percepatan bergantung pada perbandingan $q/m$ partikel.

::: {.contoh}
**Contoh 12.17 · Elektron dipercepat**

Elektron dilepas dari diam dalam medan seragam $2{,}0 \times 10^4$ N/C. (a) Berapa percepatannya? (b) Berapa kelajuannya setelah menempuh 1,0 cm, dan berapa lama?

**Penyelesaian.**

(a) $a = \dfrac{eE}{m} = \dfrac{(1{,}602 \times 10^{-19})(2{,}0 \times 10^4)}{9{,}109 \times 10^{-31}} = 3{,}5 \times 10^{15}\ \text{m/s}^2$.

(b) $v = \sqrt{2ad} = \sqrt{2(3{,}5 \times 10^{15})(0{,}010)} = 8{,}4 \times 10^6$ m/s. $t = \dfrac va = 2{,}4 \times 10^{-9}$ s.

**Memahami hasil.** Percepatannya $10^{14}$ kali $g$; berat elektron sama sekali tidak berarti. Dalam satu sentimeter dan dua nanodetik, elektron mencapai 3% laju cahaya.
:::

::: {.contoh}
**Contoh 12.18 · Pembelokan berkas elektron**

Elektron berkelajuan $2{,}0 \times 10^7$ m/s masuk mendatar ke antara dua pelat sepanjang 4,0 cm, tempat medan seragam $1{,}0 \times 10^4$ N/C berarah tegak lurus kecepatannya (Gambar 12.3). Berapa simpangan dan sudut beloknya ketika keluar?

**Penyelesaian.** Gerak mendatar berkelajuan tetap: $t = \dfrac{0{,}040}{2{,}0 \times 10^7} = 2{,}0 \times 10^{-9}$ s.

Gerak tegak lurus berpercepatan tetap, $a = \dfrac{eE}{m} = 1{,}76 \times 10^{15}\ \text{m/s}^2$:

$$
y = \tfrac12at^2 = \tfrac12(1{,}76 \times 10^{15})(2{,}0 \times 10^{-9})^2 = 3{,}5\ \text{mm}.
$$

$v_y = at = 3{,}5 \times 10^6$ m/s, sehingga $\tan\theta = \dfrac{3{,}5 \times 10^6}{2{,}0 \times 10^7}$ dan $\theta = 10°$.

**Memahami hasil.** Persis gerak peluru di Bab 2, dengan $eE/m$ menggantikan $g$. Begitulah berkas elektron diarahkan dalam tabung sinar katode dan mikroskop elektron. Dengan cara ini pula J. J. Thomson mengukur $e/m$ elektron pada tahun 1897.
:::

::: {.contoh}
**Contoh 12.19 · Percobaan tetes minyak Millikan**

Tetes minyak berjari-jari 1,0 μm (massa jenis 900 kg/m³) membawa tiga elektron berlebih. Berapa medan yang diperlukan agar tetes itu melayang diam?

**Penyelesaian.** Massa tetes: $m = \rho\cdot\tfrac43\pi r^3 = (900)\tfrac43\pi(1{,}0 \times 10^{-6})^3 = 3{,}77 \times 10^{-15}$ kg. Syarat melayang: $qE = mg$.

$$
E = \frac{mg}{3e} = \frac{(3{,}77 \times 10^{-15})(9{,}8)}{3(1{,}602 \times 10^{-19})} = 7{,}7 \times 10^4\ \text{N/C}.
$$

**Memahami hasil.** Robert Millikan membalik hitungan ini: dari medan yang membuat tetes melayang ia memperoleh muatannya, dan menemukan bahwa muatan itu selalu kelipatan bulat dari satu nilai terkecil. Itu pengukuran pertama $e$ dan bukti langsung kuantisasi muatan. Massa tetes ia peroleh dari kelajuan jatuhnya, dengan hukum Stokes (subbab 7.8).
:::

::: {.contoh}
**Contoh 12.20 · Ion dalam larutan**

Ion Na⁺ dalam air berada dalam medan 1000 N/C. (a) Berapa gaya listrik padanya? (b) Mobilitas ion Na⁺ dalam air adalah $5{,}19 \times 10^{-8}\ \text{m}^2/(\text{V·s})$; artinya kelajuan hanyutnya $v = \mu E$. Berapa kelajuan itu?

**Penyelesaian.**

(a) $F = eE = 1{,}6 \times 10^{-16}$ N.

(b) $v = (5{,}19 \times 10^{-8})(1000) = 5{,}2 \times 10^{-5}$ m/s.

**Memahami hasil.** Di ruang hampa, gaya itu akan memberi percepatan $4 \times 10^9\ \text{m/s}^2$. Dalam air, ion langsung mencapai kelajuan akhir yang sangat kecil, 0,05 mm/s, karena terus-menerus bertumbukan dengan molekul air: gaya listrik diimbangi gaya hambat kental. Gerak hanyut inilah yang menghantarkan arus dalam larutan (Bab 13), dan perbedaan mobilitas antarion dimanfaatkan dalam elektroforesis.
:::

::: {.kuis}
**Kuis cepat 12.4**

Proton dan elektron dilepas dari diam dalam medan seragam yang sama. Bandingkan besar gaya dan besar percepatan keduanya.
:::

## 12.5 Hukum Gauss

### Fluks listrik

**Fluks listrik** melalui suatu permukaan mengukur "banyaknya garis medan" yang menembusnya. Untuk medan seragam yang menembus permukaan datar seluas $A$:

$$
\Phi_E = EA\cos\theta , \qquad \text{(12.12)}
$$

dengan $\theta$ sudut antara medan dan garis normal permukaan.

### Hukum Gauss

::: {.inti}
**Hukum Gauss.** Fluks listrik total yang keluar dari permukaan tertutup mana pun sama dengan muatan total di dalamnya dibagi $\varepsilon_0$:

$$
\Phi_E = \frac{Q_\text{dalam}}{\varepsilon_0} . \qquad \text{(12.13)}
$$
:::

Hukum Gauss setara dengan hukum Coulomb, tetapi untuk susunan muatan yang setangkup ia jauh lebih mudah dipakai. Caranya: pilih permukaan khayal (**permukaan Gauss**) yang bentuknya mengikuti kesetangkupan muatan, sehingga medan sama besar di seluruh permukaan itu.

Untuk muatan titik (Gambar 12.4), permukaan Gauss berupa bola berjari-jari $r$: fluksnya $E \cdot 4\pi r^2 = Q/\varepsilon_0$, sehingga $E = Q/(4\pi\varepsilon_0r^2)$. Hukum Coulomb muncul kembali. Faktor $1/r^2$ hanyalah akibat luas bola yang tumbuh sebagai $r^2$.

| Susunan muatan | Medan | Bergantung pada jarak sebagai |
|---|---|---|
| Titik, atau di luar bola setangkup | $E = \dfrac{kQ}{r^2}$ | $1/r^2$ |
| Di dalam kulit bola bermuatan | $E = 0$ | — |
| Di dalam bola pejal bermuatan seragam | $E = \dfrac{kQr}{R^3}$ | $r$ |
| Garis panjang, rapat muatan $\lambda$ | $E = \dfrac{2k\lambda}{r}$ | $1/r$ |
| Bidang luas, rapat muatan $\sigma$ | $E = \dfrac{\sigma}{2\varepsilon_0}$ | tetap |
| Tepat di luar permukaan konduktor | $E = \dfrac{\sigma}{\varepsilon_0}$ | — |

Dua hasil penting untuk kimia. Pertama, **dari luar, bola bermuatan setangkup berperilaku seperti muatan titik di pusatnya**; itu sebabnya ion boleh diperlakukan sebagai muatan titik. Kedua, **kulit bola tidak menghasilkan medan di dalamnya**; itu dasar gagasan **perisai**: elektron valensi hanya merasakan muatan inti dikurangi muatan elektron-elektron di kulit yang lebih dalam.

### Konduktor dalam kesetimbangan

Di dalam konduktor, muatan bebas bergerak sampai tidak ada lagi gaya padanya. Akibatnya:

- medan listrik di **dalam** konduktor nol;
- muatan berlebih seluruhnya berada di **permukaan**;
- medan tepat di luar permukaan tegak lurus permukaan itu;
- muatan paling rapat di bagian yang runcing, dan medan di sana paling kuat.

Butir pertama adalah asas **sangkar Faraday**: ruang yang dikelilingi logam terlindung dari medan listrik luar. Butir terakhir adalah asas penangkal petir.

::: {.contoh}
**Contoh 12.21 · Fluks**

(a) Medan seragam 500 N/C menembus bidang seluas 0,20 m² yang garis normalnya membentuk sudut 60° dengan medan. Berapa fluksnya? (b) Berapa fluks total yang keluar dari permukaan tertutup yang melingkupi muatan +2,0 μC?

**Penyelesaian.**

(a) $\Phi = (500)(0{,}20)\cos 60° = 50\ \text{N·m}^2/\text{C}$.

(b) $\Phi = \dfrac{2{,}0 \times 10^{-6}}{8{,}854 \times 10^{-12}} = 2{,}3 \times 10^5\ \text{N·m}^2/\text{C}$.

**Memahami hasil.** Hasil (b) tidak bergantung pada bentuk atau ukuran permukaannya, dan tidak pada letak muatan di dalamnya.
:::

::: {.contoh}
**Contoh 12.22 · Kulit bola bermuatan**

Kulit bola logam berjari-jari 10 cm bermuatan +50 nC. Berapa medan pada jarak (a) 5,0 cm; (b) 20 cm dari pusatnya?

**Penyelesaian.**

(a) Permukaan Gauss berjari-jari 5,0 cm tidak melingkupi muatan apa pun: $E = 0$.

(b) $E = \dfrac{(8{,}988 \times 10^9)(50 \times 10^{-9})}{(0{,}20)^2} = 1{,}1 \times 10^4$ N/C.

**Memahami hasil.** Di dalam, tarikan muatan di sisi yang dekat tepat diimbangi muatan yang lebih banyak di sisi yang jauh. Di luar, kulit itu tidak dapat dibedakan dari muatan titik di pusatnya.
:::

::: {.contoh}
**Contoh 12.23 · Medan di permukaan inti atom**

Inti emas memuat 79 proton dan berjari-jari 7,0 fm. Anggap muatannya tersebar seragam. Berapa medan listrik (a) di permukaan inti; (b) di tengah-tengah antara pusat dan permukaan?

**Penyelesaian.**

(a) $E = \dfrac{k(79e)}{R^2} = \dfrac{(8{,}988 \times 10^9)(79)(1{,}602 \times 10^{-19})}{(7{,}0 \times 10^{-15})^2} = 2{,}3 \times 10^{21}$ N/C.

(b) Di dalam bola seragam, $E \propto r$: setengahnya, $1{,}2 \times 10^{21}$ N/C.

**Memahami hasil.** Medan ini sepuluh miliar kali medan pada elektron atom hidrogen. Gaya tolak listrik antarproton di dalam inti sangat besar; inti tetap utuh karena gaya inti kuat, yang jauh lebih kuat lagi tetapi berjangkauan sangat pendek.
:::

::: {.contoh}
**Contoh 12.24 · Kawat panjang bermuatan**

Kawat panjang memiliki rapat muatan 2,0 nC/m. Berapa medan pada jarak 5,0 cm darinya?

**Penyelesaian.**

$$
E = \frac{2k\lambda}{r} = \frac{2(8{,}988 \times 10^9)(2{,}0 \times 10^{-9})}{0{,}050} = 720\ \text{N/C}.
$$

**Memahami hasil.** Medan garis melemah hanya sebagai $1/r$, lebih lambat daripada muatan titik. Molekul DNA, yang membawa dua muatan negatif tiap 0,34 nm panjangnya, berperilaku seperti muatan garis; medannya berjangkauan jauh dan menarik awan ion positif yang rapat di sekelilingnya.
:::

::: {.contoh}
**Contoh 12.25 · Berapa banyak muatan yang dapat ditampung bola logam?**

Udara menjadi penghantar (tembus) jika medan melampaui $3{,}0 \times 10^6$ N/C. Berapa muatan terbesar yang dapat ditahan bola logam berjari-jari 10 cm di udara?

**Penyelesaian.** Medan di permukaan bola: $E = \dfrac{kQ}{R^2}$.

$$
Q = \frac{ER^2}{k} = \frac{(3{,}0 \times 10^6)(0{,}10)^2}{8{,}988 \times 10^9} = 3{,}3 \times 10^{-6}\ \text{C}.
$$

**Memahami hasil.** Hanya tiga mikrocoulomb; lebih dari itu, muatan bocor ke udara sebagai percikan. Karena $Q \propto R^2$, kubah generator Van de Graaff dibuat besar dan halus. Sebaliknya, ujung runcing berjari-jari kecil mencapai medan tembus pada muatan yang sangat sedikit, dan membocorkan muatan dengan tenang; itu cara kerja penangkal petir.
:::

::: {.kuis}
**Kuis cepat 12.5**

Mengapa penumpang di dalam mobil atau pesawat terbang aman ketika kendaraannya tersambar petir?
:::

## 12.10 Medan dari muatan yang tersebar

Hukum Coulomb ditulis untuk muatan titik. Muatan pada benda nyata tersebar sepanjang batang, pada permukaan pelat, atau di dalam volume. Hukum Gauss (subbab 12.5) menyelesaikan susunan yang sangat setangkup, tetapi untuk susunan lain kita kembali ke cara yang paling langsung: **potong muatan menjadi bagian-bagian kecil, hitung medan tiap bagian, lalu jumlahkan**. Jika bagian-bagiannya dibuat sangat kecil, penjumlahan itu menjadi integral:

$$
\vec E = \int d\vec E, \qquad dE = \frac{k\,dq}{r^2} . \qquad \text{(12.30)}
$$

::: {.strategi}
**Strategi · Menghitung medan muatan tersebar**

1. Pilih satu bagian kecil $dq$ dan nyatakan dalam ukuran geometrinya: $dq = \lambda\,dx$ (garis), $dq = \sigma\,dA$ (permukaan), atau $dq = \rho\,dV$ (volume).
2. Tulis besar $dE$ dan tentukan arahnya.
3. **Manfaatkan kesetangkupan**: komponen yang pasti saling meniadakan tidak perlu dihitung.
4. Integralkan komponen yang tersisa.
5. Periksa batas-batasnya: jauh dari benda, hasilnya harus menjadi medan muatan titik.
:::

### Cincin bermuatan

Untuk cincin berjari-jari $R$ bermuatan $Q$, semua bagian $dq$ berjarak sama dari titik P pada sumbu, $\sqrt{z^2 + R^2}$ (Gambar 12.9). Komponen tegak lurus sumbu saling meniadakan; komponen sepanjang sumbu menjumlah, masing-masing dikalikan $\cos\theta = z/\sqrt{z^2 + R^2}$:

$$
\boxed{E_z = \frac{kQz}{(z^2 + R^2)^{3/2}}} \qquad \text{(12.31)}
$$

Di pusat cincin ($z = 0$) medannya nol. Jauh dari cincin ($z \gg R$), $E_z \to kQ/z^2$, seperti muatan titik.

### Cakram dan bidang bermuatan

Cakram berjari-jari $R$ dengan rapat muatan $\sigma$ dapat dipandang sebagai tumpukan cincin. Menjumlahkan (12.31) untuk semua cincin dari jari-jari 0 sampai $R$ memberi

$$
E_z = \frac{\sigma}{2\varepsilon_0}\left[1 - \frac{z}{\sqrt{z^2 + R^2}}\right] . \qquad \text{(12.32)}
$$

Jika cakram sangat luas ($R \to \infty$), suku dalam kurung menjadi 1, dan $E = \sigma/2\varepsilon_0$: tidak bergantung pada jarak, persis hasil hukum Gauss untuk bidang luas (subbab 12.5). Dua cara yang sama sekali berbeda memberi jawaban yang sama.

### Batang bermuatan

Untuk batang sepanjang $L$ dengan rapat muatan $\lambda$, di titik pada perpanjangan batang sejauh $d$ dari ujung terdekatnya:

$$
E = \int_d^{d+L}\frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac1d - \frac{1}{d + L}\right] = \frac{k\lambda L}{d(d + L)} . \qquad \text{(12.33)}
$$

::: {.contoh}
**Contoh 12.48 · Medan cincin**

Cincin berjari-jari 5,0 cm bermuatan +10 nC. Berapa medan di titik pada sumbunya sejauh 5,0 cm dari pusat? Di mana medan pada sumbu paling besar?

**Penyelesaian.**

$$
E = \frac{(8{,}988 \times 10^9)(10 \times 10^{-9})(0{,}050)}{(0{,}050^2 + 0{,}050^2)^{3/2}} = 1{,}27 \times 10^4\ \text{N/C}.
$$

Medan nol di pusat dan menuju nol di jauh, jadi ada maksimum di antaranya. Turunan (12.31) terhadap $z$ sama dengan nol di $z = R/\sqrt2 = 3{,}5$ cm, dengan $E = 1{,}38 \times 10^4$ N/C.

**Memahami hasil.** Jika seluruh muatan dipusatkan di pusat cincin, medan di $z = 5{,}0$ cm akan $3{,}6 \times 10^4$ N/C. Cincin memberi lebih kecil, karena muatannya lebih jauh dan sebagian medannya meniadakan.
:::

::: {.contoh}
**Contoh 12.49 · Batang bermuatan**

Batang plastik sepanjang 1,0 m bermuatan seragam 2,0 nC/m. Berapa medan di titik pada perpanjangan batang, 0,50 m dari ujungnya?

**Penyelesaian.**

$$
E = \frac{k\lambda L}{d(d + L)} = \frac{(8{,}988 \times 10^9)(2{,}0 \times 10^{-9})(1{,}0)}{(0{,}50)(1{,}50)} = 24\ \text{N/C}.
$$

**Memahami hasil.** Muatan totalnya 2,0 nC. Jika seluruhnya dipusatkan di tengah batang (berjarak 1,0 m), medannya 18 N/C. Hasil sebenarnya lebih besar, karena bagian batang yang dekat menyumbang jauh lebih banyak ($1/x^2$) daripada yang dikurangi bagian yang jauh.
:::

::: {.contoh}
**Contoh 12.50 · Cakram yang tidak terlalu luas**

Cakram berjari-jari 10 cm bermuatan seragam $1{,}0\ \mu\text{C/m}^2$. Berapa medan pada sumbunya sejauh 2,0 cm? Bandingkan dengan bidang tak berhingga.

**Penyelesaian.** $\dfrac{\sigma}{2\varepsilon_0} = \dfrac{1{,}0 \times 10^{-6}}{2(8{,}854 \times 10^{-12})} = 5{,}65 \times 10^4$ N/C. Faktor kurung: $1 - \dfrac{0{,}020}{\sqrt{0{,}020^2 + 0{,}10^2}} = 0{,}804$.

$E = (5{,}65 \times 10^4)(0{,}804) = 4{,}5 \times 10^4$ N/C, 80% nilai bidang tak berhingga.

**Memahami hasil.** Pada jarak yang kecil dibandingkan ukuran cakram, cakram "tampak" seperti bidang luas. Itulah alasan kapasitor pelat sejajar (subbab 12.7) memiliki medan yang hampir seragam asal celahnya jauh lebih kecil daripada pelatnya.
:::

::: {.kuis}
**Kuis cepat 12.10**

Berapa medan listrik tepat di pusat cincin bermuatan seragam? Mengapa?
:::


## Sebelum menyerahkan, periksa sendiri
- Semua adegan di daftar ada, urutan dan id sesuai.
- Total narasi 5.400–6.600 karakter; setiap baris punya `# visual:`.
- Setiap sorotan muncul persis di teksnya; tidak ada angka/simbol yang ditulis sebagai angka di teks narasi.
- Semua angka sama dengan kutipan buku; hitungan baru dicek ulang.
- File `bagian-2.txt` sudah dibuat dan tautannya diberikan.
