# Tugas: tulis naskah narasi Bagian 1 — "Muatan dan hukum Coulomb"

> **Cara menyerahkan hasil (wajib):** setelah selesai, **buat file teks yang bisa diunduh bernama `bagian-1.txt`** berisi seluruh hasil (blok kode Python + bagian "Cek angka"), lalu beri tautan unduhnya di akhir jawaban. Tampilkan juga isinya di chat. Jangan memotong atau meringkas isi file.

Kamu adalah penulis naskah video edukasi fisika berbahasa Indonesia. Kerjakan dengan teliti; hasilmu akan diperiksa dan direvisi oleh editor (hitungan dicek ulang, kalimat yang lemah ditulis ulang).

## Konteks video
- Judul seri: Fisika Umum versi lengkap untuk mahasiswa S1 Kimia (UNESA). Video ini: **"Listrik" — Bab 12 Listrik Statis dan Bab 13 Listrik Dinamis**, total ±70 menit, 7 bagian. Kamu menulis **Bagian 1 saja** (subbab 12.1, 12.2). Pembuka video, judul, dan rangkuman akhir ditulis orang lain — jangan dibuat.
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
- **Panjang Bagian 1: ±6.000 karakter narasi total (boleh 5.400–6.600)**, kira-kira 40–55 baris, dibagi merata ke adegan.

## Adegan yang harus ditulis (urutan & id tetap)
1. id `charge` — **Dua jenis muatan**: gosok, tarik-tolak, proton/elektron, satuan coulomb
2. id `quantize` — **Terkuantisasi dan kekal**: q = ne, e = 1,602×10⁻¹⁹ C, kekekalan, Contoh 12.1 & 12.2 (betapa netralnya benda), 12.3 elektrolisis
3. id `conductor` — **Konduktor dan isolator**: elektron bebas vs terikat, induksi/polarisasi, mengapa sisir menarik kertas
4. id `coulomb` — **Hukum Coulomb**: F = kq₁q₂/r², k, ε₀, arah, 1/r²; Contoh 12.4 dan 12.5 (listrik melawan gravitasi: rasio ~10³⁹)
5. id `superpose` — **Asas superposisi**: jumlah vektor; Contoh 12.6 tiga muatan segaris, 12.7 titik tanpa gaya, 12.8 dua dimensi (komponen)
6. id `ionforce` — **Gaya antara dua ion**: Contoh 12.9 dua bola saling menolak (sudut tali) dan 12.10 gaya Na⁺–Cl⁻

## Format keluaran (WAJIB persis)
Satu blok kode Python saja, berisi daftar pemanggilan `S(...)` dipisah koma. Tidak ada teks lain di dalam blok. Contoh:

```python
S("coulomb", "Hukum Coulomb", "build", [
    L("Sekarang kita ukur seberapa kuat dua muatan saling mendorong.", ["seberapa kuat"]),  # visual: dua bola bermuatan di neraca puntir, benang memuntir
    L("Coulomb menemukan: gaya sebanding dengan hasil kali kedua muatan, dan berbanding terbalik dengan kuadrat jaraknya.", ["kuadrat jaraknya"], 1.0),  # visual: kartu rumus F = k q1 q2 / r² muncul; r digandakan → panah gaya mengecil jadi seperempat
], part=1),
```

- `S(id, judul_adegan, mood, [baris...], part=1)` — mood salah satu: "wonder", "build", "tension", "bright", "resolve".
- `L(teks, [sorotan], jeda)` — sorotan = 1–2 frasa yang **persis** ada di teks (kata kunci subtitle). Jeda opsional: biarkan kosong (0,7 detik) atau 1.0 setelah hasil penting/akhir contoh.
- **Setiap baris wajib diberi komentar `# visual: ...`** yang menjelaskan apa yang tampil/bergerak di layar saat kalimat itu dibacakan (benda apa, bergerak bagaimana, kartu rumus apa, angka mana yang disorot). Visual harus *menjelaskan*, bukan hiasan.
- Rumus di komentar visual boleh ditulis dengan simbol biasa (F = k q₁q₂/r², E = F/q₀).

Setelah blok kode, tulis bagian **"Cek angka"**: daftar setiap angka hasil hitung yang kamu pakai, dengan perhitungannya singkat (misalnya `F = 8,99e9 × 1e-6 × 2e-6 / 0,03² = 20 N`).

## Kutipan buku (sumber materi & angka — patuhi)
## 12.1 Muatan listrik

### Dua jenis muatan

Gosokkan penggaris plastik pada rambut kering, dan penggaris itu menarik sobekan kertas. Gejala ini sudah dikenal orang Yunani kuno pada batu ambar, *elektron* dalam bahasa mereka. Percobaan sederhana menunjukkan tiga hal:

- Ada **dua jenis** muatan, yang oleh Benjamin Franklin dinamai positif dan negatif.
- Muatan sejenis **tolak-menolak**; muatan tak sejenis **tarik-menarik**.
- Benda biasanya netral, karena memuat kedua jenis dalam jumlah sama.

Kini kita tahu asalnya. Atom terdiri atas inti bermuatan positif (proton dan neutron) dan elektron bermuatan negatif. Menggosok tidak menciptakan muatan; ia **memindahkan** elektron dari satu benda ke benda lain.

| Partikel | Muatan | Massa (kg) |
|---|---|---|
| Elektron | $-e$ | $9{,}109 \times 10^{-31}$ |
| Proton | $+e$ | $1{,}673 \times 10^{-27}$ |
| Neutron | 0 | $1{,}675 \times 10^{-27}$ |

Satuan muatan adalah **coulomb** (C). **Muatan elementer**:

$$
\boxed{e = 1{,}602 \times 10^{-19}\ \text{C}} \qquad \text{(12.1)}
$$

### Kuantisasi dan kekekalan

::: {.inti}
**Muatan terkuantisasi.** Muatan setiap benda adalah kelipatan bulat muatan elementer: $q = \pm Ne$.

**Muatan kekal.** Jumlah aljabar muatan dalam sistem terisolasi tidak pernah berubah.
:::

Kekekalan muatan adalah dasar penyetaraan muatan dalam persamaan reaksi dan setengah-reaksi redoks: jumlah muatan di ruas kiri harus sama dengan di ruas kanan.

Satu mol muatan elementer disebut **tetapan Faraday**:

$$
F = N_Ae = 96\,485\ \text{C/mol}. \qquad \text{(12.2)}
$$

### Konduktor dan isolator

Dalam **konduktor** (logam, larutan elektrolit, garam leleh), ada muatan yang bebas bergerak: elektron pada logam, ion pada larutan. Dalam **isolator** (kaca, plastik, air murni, udara kering), semua muatan terikat pada tempatnya. **Semikonduktor** berada di antaranya.

Benda dapat dimuati dengan tiga cara: digosok, disentuh benda bermuatan (konduksi), atau didekati benda bermuatan lalu dibumikan (induksi). Benda netral pun ditarik benda bermuatan, karena muatan di dalamnya sedikit bergeser: sisi yang dekat menjadi berlawanan tanda dan ditarik lebih kuat. Pergeseran ini disebut **polarisasi**, dan ia akan muncul lagi di subbab 12.8.

::: {.contoh}
**Contoh 12.1 · Menghitung elektron**

(a) Berapa elektron berlebih pada benda bermuatan −1,0 μC? (b) Balon yang digosok bermuatan −50 nC. Berapa elektron yang berpindah kepadanya?

**Penyelesaian.**

(a) $N = \dfrac{1{,}0 \times 10^{-6}}{1{,}602 \times 10^{-19}} = 6{,}2 \times 10^{12}$.

(b) $N = \dfrac{50 \times 10^{-9}}{1{,}602 \times 10^{-19}} = 3{,}1 \times 10^{11}$.

**Memahami hasil.** Triliunan elektron, tetapi butir muatannya begitu kecil sehingga dalam percobaan sehari-hari muatan tampak malar. Satu coulomb adalah muatan yang sangat besar; muatan statis biasa berukuran nanocoulomb sampai mikrocoulomb.
:::

::: {.contoh}
**Contoh 12.2 · Betapa netralnya benda**

Sekeping tembaga bermassa 3,0 g (63,55 g/mol; 29 elektron tiap atom). (a) Berapa muatan total semua elektronnya? (b) Jika keping itu bermuatan +50 nC, berapa bagian elektronnya yang hilang?

**Penyelesaian.**

(a) Banyaknya atom: $\dfrac{3{,}0}{63{,}55}(6{,}022 \times 10^{23}) = 2{,}84 \times 10^{22}$. Banyaknya elektron: $29 \times 2{,}84 \times 10^{22} = 8{,}2 \times 10^{23}$. Muatannya: $-(8{,}2 \times 10^{23})(1{,}602 \times 10^{-19}) = -1{,}3 \times 10^5$ C.

(b) Elektron yang hilang $3{,}1 \times 10^{11}$ (Contoh 12.1). Bagiannya: $\dfrac{3{,}1 \times 10^{11}}{8{,}2 \times 10^{23}} = 4 \times 10^{-13}$.

**Memahami hasil.** Benda "bermuatan" pun hampir netral sempurna: hanya empat dari sepuluh triliun elektron yang berpindah. Materi memuat muatan positif dan negatif yang luar biasa besar, yang saling meniadakan dengan ketelitian luar biasa. Sedikit saja ketakseimbangan sudah menimbulkan gaya yang besar.
:::

::: {.contoh}
**Contoh 12.3 · Muatan dalam elektrolisis**

Berapa muatan yang diperlukan untuk mengendapkan 1,00 g tembaga dari larutan Cu²⁺?

**Penyelesaian.** $n = \dfrac{1{,}00}{63{,}55} = 0{,}01574$ mol tembaga. Tiap ion memerlukan dua elektron:

$$
Q = 2nF = 2(0{,}01574)(96\,485) = 3{,}04 \times 10^3\ \text{C}.
$$

**Memahami hasil.** Tiga ribu coulomb, muatan yang mustahil dikumpulkan pada satu benda, mengalir dengan mudah melalui kawat karena di dalam konduktor muatan positif dan negatif tetap hampir seimbang di setiap tempat. Hukum Faraday tentang elektrolisis hanyalah kuantisasi muatan yang dihitung per mol.
:::

::: {.kuis}
**Kuis cepat 12.1**

Batang kaca bermuatan positif didekatkan ke bola logam netral yang tergantung. Bola itu tertarik. Apakah bola menjadi bermuatan?
:::

## 12.2 Hukum Coulomb

### Gaya antara dua muatan titik

Pada tahun 1785 Charles Coulomb mengukur gaya antara dua bola kecil bermuatan dengan neraca puntir. Hasilnya:

$$
\boxed{F = k\,\frac{\lvert q_1q_2\rvert}{r^2}, \qquad k = \frac{1}{4\pi\varepsilon_0} = 8{,}988 \times 10^9\ \text{N·m}^2/\text{C}^2} \qquad \text{(12.3)}
$$

$\varepsilon_0 = 8{,}854 \times 10^{-12}\ \text{C}^2/(\text{N·m}^2)$ disebut **permitivitas ruang hampa**. Gayanya bekerja sepanjang garis hubung kedua muatan: tolak-menolak jika sejenis, tarik-menarik jika tak sejenis. Sesuai hukum ketiga Newton, gaya pada kedua muatan sama besar dan berlawanan arah.

Bentuknya sama dengan hukum gravitasi Newton: berbanding terbalik dengan kuadrat jarak. Bedanya, gaya listrik dapat tarik atau tolak, dan jauh lebih kuat.

Untuk hitungan skala atom, satuan yang praktis:

$$
ke^2 = 2{,}307 \times 10^{-28}\ \text{J·m} = 1{,}440\ \text{eV·nm}. \qquad \text{(12.4)}
$$

### Asas superposisi

Jika ada lebih dari dua muatan, gaya pada satu muatan adalah **jumlah vektor** gaya dari tiap muatan lain, masing-masing dihitung seolah-olah yang lain tidak ada.

::: {.strategi}
**Strategi · Soal hukum Coulomb**

1. Gambar muatan-muatannya dan tandai muatan yang ditinjau.
2. Untuk tiap muatan lain, hitung **besar** gaya dengan (12.3), memakai nilai mutlak muatan.
3. Tentukan **arah** dari tanda: sejenis menolak, tak sejenis menarik. Gambar anak panahnya.
4. Uraikan tiap gaya ke komponen $x$ dan $y$, lalu jumlahkan per komponen.
5. Ubah satuan lebih dulu: μC ke C, cm ke m.
:::

::: {.contoh}
**Contoh 12.4 · Gaya antara dua muatan**

Muatan +3,0 μC dan −5,0 μC terpisah 20 cm. Berapa gaya di antara keduanya?

**Penyelesaian.**

$$
F = (8{,}988 \times 10^9)\frac{(3{,}0 \times 10^{-6})(5{,}0 \times 10^{-6})}{(0{,}20)^2} = 3{,}4\ \text{N}, \quad \text{tarik-menarik}.
$$

**Memahami hasil.** Muatan sekecil beberapa mikrocoulomb sudah menghasilkan gaya yang terasa, setara berat benda 340 g.
:::

::: {.contoh}
**Contoh 12.5 · Listrik melawan gravitasi**

Dalam atom hidrogen, elektron dan proton terpisah rata-rata $5{,}29 \times 10^{-11}$ m. Bandingkan gaya listrik dan gaya gravitasi di antara keduanya.

**Penyelesaian.**

$$
F_e = \frac{ke^2}{r^2} = \frac{2{,}307 \times 10^{-28}}{(5{,}29 \times 10^{-11})^2} = 8{,}2 \times 10^{-8}\ \text{N}.
$$

$$
F_g = \frac{Gm_em_p}{r^2} = \frac{(6{,}674 \times 10^{-11})(9{,}109 \times 10^{-31})(1{,}673 \times 10^{-27})}{(5{,}29 \times 10^{-11})^2} = 3{,}6 \times 10^{-47}\ \text{N}.
$$

Perbandingannya $2{,}3 \times 10^{39}$.

**Memahami hasil.** Gravitasi dapat diabaikan sepenuhnya dalam atom dan molekul; kimia adalah urusan gaya listrik semata. Gravitasi baru menguasai pada skala planet, karena benda besar netral secara listrik sedangkan massa selalu menjumlah.
:::

::: {.contoh}
**Contoh 12.6 · Tiga muatan segaris**

Tiga muatan terletak pada sumbu $x$: $q_1 = +4{,}0$ μC di $x = 0$; $q_2 = -2{,}0$ μC di $x = 0{,}30$ m; $q_3 = +3{,}0$ μC di $x = 0{,}50$ m. Berapa gaya total pada $q_3$?

**Penyelesaian.**

Dari $q_1$ (sejenis, menolak ke arah $+x$), jarak 0,50 m:

$$
F_{31} = (8{,}988 \times 10^9)\frac{(4{,}0 \times 10^{-6})(3{,}0 \times 10^{-6})}{(0{,}50)^2} = 0{,}43\ \text{N}.
$$

Dari $q_2$ (tak sejenis, menarik ke arah $-x$), jarak 0,20 m:

$$
F_{32} = (8{,}988 \times 10^9)\frac{(2{,}0 \times 10^{-6})(3{,}0 \times 10^{-6})}{(0{,}20)^2} = 1{,}35\ \text{N}.
$$

Total: $0{,}43 - 1{,}35 = -0{,}92$ N, ke arah $-x$.

**Memahami hasil.** Muatan $q_2$ lebih kecil daripada $q_1$, tetapi jauh lebih dekat, dan jarak masuk sebagai kuadrat.
:::

::: {.contoh}
**Contoh 12.7 · Titik tanpa gaya**

Muatan +4,0 μC dan +1,0 μC terpisah 30 cm. Di mana muatan ketiga harus diletakkan agar gaya totalnya nol?

**Penyelesaian.** Titik itu harus di antara keduanya, tempat kedua gaya tolak berlawanan arah. Misalkan jaraknya $x$ dari muatan besar:

$$
\frac{4{,}0}{x^2} = \frac{1{,}0}{(0{,}30 - x)^2} \quad\Longrightarrow\quad \frac{x}{0{,}30 - x} = 2 \quad\Longrightarrow\quad x = 0{,}20\ \text{m}.
$$

**Memahami hasil.** Titik setimbang lebih dekat ke muatan yang kecil, dan letaknya tidak bergantung pada besar atau tanda muatan ketiga.
:::

::: {.contoh}
**Contoh 12.8 · Superposisi dalam dua dimensi**

Tiga muatan berada di titik sudut segitiga siku-siku (Gambar 12.1): $q_1 = +2{,}0$ μC di titik asal; $q_2 = +3{,}0$ μC di (0,30 m; 0); $q_3 = -4{,}0$ μC di (0; 0,40 m). Tentukan gaya total pada $q_1$.

**Penyelesaian.**

$F_{12} = (8{,}988 \times 10^9)\dfrac{(2{,}0 \times 10^{-6})(3{,}0 \times 10^{-6})}{(0{,}30)^2} = 0{,}60$ N, tolak, ke arah $-x$.

$F_{13} = (8{,}988 \times 10^9)\dfrac{(2{,}0 \times 10^{-6})(4{,}0 \times 10^{-6})}{(0{,}40)^2} = 0{,}45$ N, tarik, ke arah $+y$.

$$
F = \sqrt{0{,}60^2 + 0{,}45^2} = 0{,}75\ \text{N}, \qquad \theta = \tan^{-1}\frac{0{,}45}{0{,}60} = 37°\ \text{di atas sumbu } -x .
$$

**Memahami hasil.** Gaya adalah vektor: besarnya tidak dijumlahkan langsung ($0{,}60 + 0{,}45 \ne 0{,}75$).
:::

::: {.contoh}
**Contoh 12.9 · Dua bola yang saling menolak**

Dua bola kecil identik bermassa 2,0 g digantung dari satu titik dengan benang 50 cm. Setelah diberi muatan sama, tiap benang menyimpang 10° dari garis tegak. Berapa muatan tiap bola?

**Penyelesaian.** Pada tiap bola bekerja berat, tegangan benang, dan gaya tolak listrik mendatar. Kesetimbangan memberi $F = mg\tan\theta$:

$$
F = (0{,}0020)(9{,}8)\tan 10° = 3{,}46 \times 10^{-3}\ \text{N}.
$$

Jarak antarbola: $r = 2L\sin\theta = 2(0{,}50)\sin 10° = 0{,}174$ m.

$$
q = \sqrt{\frac{Fr^2}{k}} = \sqrt{\frac{(3{,}46 \times 10^{-3})(0{,}174)^2}{8{,}988 \times 10^9}} = 1{,}1 \times 10^{-7}\ \text{C} = 0{,}11\ \mu\text{C}.
$$

**Memahami hasil.** Ini soal kesetimbangan dari Bab 3 dengan satu gaya baru. Elektroskop sederhana bekerja dengan asas ini.
:::

::: {.contoh}
**Contoh 12.10 · Gaya antara dua ion**

Dalam molekul NaCl berfasa gas, ion Na⁺ dan Cl⁻ terpisah 0,236 nm. Berapa gaya tarik di antara keduanya?

**Penyelesaian.**

$$
F = \frac{ke^2}{r^2} = \frac{2{,}307 \times 10^{-28}}{(0{,}236 \times 10^{-9})^2} = 4{,}1 \times 10^{-9}\ \text{N}.
$$

**Memahami hasil.** Empat nanonewton tampak kecil, tetapi ion natrium hanya bermassa $3{,}8 \times 10^{-26}$ kg; gaya itu $10^{16}$ kali beratnya. Gaya sebesar ini kini dapat diukur langsung dengan mikroskop gaya atom.
:::

::: {.kuis}
**Kuis cepat 12.2**

Jarak antara dua muatan dijadikan tiga kali, dan salah satu muatannya dijadikan dua kali. Bagaimana gayanya berubah?
:::


## Sebelum menyerahkan, periksa sendiri
- Semua adegan di daftar ada, urutan dan id sesuai.
- Total narasi 5.400–6.600 karakter; setiap baris punya `# visual:`.
- Setiap sorotan muncul persis di teksnya; tidak ada angka/simbol yang ditulis sebagai angka di teks narasi.
- Semua angka sama dengan kutipan buku; hitungan baru dicek ulang.
- File `bagian-1.txt` sudah dibuat dan tautannya diberikan.
