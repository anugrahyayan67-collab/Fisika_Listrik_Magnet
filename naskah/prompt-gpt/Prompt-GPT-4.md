# Tugas: tulis naskah narasi Bagian 4 — "Listrik di dalam molekul dan larutan"

> **Cara menyerahkan hasil (wajib):** setelah selesai, **buat file teks yang bisa diunduh bernama `bagian-4.txt`** berisi seluruh hasil (blok kode Python + bagian "Cek angka"), lalu beri tautan unduhnya di akhir jawaban. Tampilkan juga isinya di chat. Jangan memotong atau meringkas isi file.

Kamu adalah penulis naskah video edukasi fisika berbahasa Indonesia. Kerjakan dengan teliti; hasilmu akan diperiksa dan direvisi oleh editor (hitungan dicek ulang, kalimat yang lemah ditulis ulang).

## Konteks video
- Judul seri: Fisika Umum versi lengkap untuk mahasiswa S1 Kimia (UNESA). Video ini: **"Listrik" — Bab 12 Listrik Statis dan Bab 13 Listrik Dinamis**, total ±70 menit, 7 bagian. Kamu menulis **Bagian 4 saja** (subbab 12.9, 12.11). Pembuka video, judul, dan rangkuman akhir ditulis orang lain — jangan dibuat.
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
- **Panjang Bagian 4: ±6.000 karakter narasi total (boleh 5.400–6.600)**, kira-kira 40–55 baris, dibagi merata ke adegan.

## Adegan yang harus ditulis (urutan & id tetap)
1. id `polar` — **Ikatan polar dan momen dipol**: debye, % ionik; Contoh 12.43 H–Cl, 12.44 molekul air (penjumlahan vektor)
2. id `lattice` — **Energi kisi kristal ion**: tetapan Madelung, Born; Contoh 12.45 NaCl
3. id `intermol` — **Gaya antarmolekul**: ion–dipol, dipol–dipol, ketergantungan r; Contoh 12.46, 12.47 ikatan hidrogen
4. id `debye` — **Awan ion dan perisai**: atmosfer ion, panjang Debye, kekuatan ion; Contoh 12.51
5. id `activity` — **Koefisien aktivitas**: Debye–Hückel, ln γ; Contoh 12.52, 12.53 efek garam pada kelarutan

## Format keluaran (WAJIB persis)
Satu blok kode Python saja, berisi daftar pemanggilan `S(...)` dipisah koma. Tidak ada teks lain di dalam blok. Contoh:

```python
S("coulomb", "Hukum Coulomb", "build", [
    L("Sekarang kita ukur seberapa kuat dua muatan saling mendorong.", ["seberapa kuat"]),  # visual: dua bola bermuatan di neraca puntir, benang memuntir
    L("Coulomb menemukan: gaya sebanding dengan hasil kali kedua muatan, dan berbanding terbalik dengan kuadrat jaraknya.", ["kuadrat jaraknya"], 1.0),  # visual: kartu rumus F = k q1 q2 / r² muncul; r digandakan → panah gaya mengecil jadi seperempat
], part=4),
```

- `S(id, judul_adegan, mood, [baris...], part=4)` — mood salah satu: "wonder", "build", "tension", "bright", "resolve".
- `L(teks, [sorotan], jeda)` — sorotan = 1–2 frasa yang **persis** ada di teks (kata kunci subtitle). Jeda opsional: biarkan kosong (0,7 detik) atau 1.0 setelah hasil penting/akhir contoh.
- **Setiap baris wajib diberi komentar `# visual: ...`** yang menjelaskan apa yang tampil/bergerak di layar saat kalimat itu dibacakan (benda apa, bergerak bagaimana, kartu rumus apa, angka mana yang disorot). Visual harus *menjelaskan*, bukan hiasan.
- Rumus di komentar visual boleh ditulis dengan simbol biasa (F = k q₁q₂/r², E = F/q₀).

Setelah blok kode, tulis bagian **"Cek angka"**: daftar setiap angka hasil hitung yang kamu pakai, dengan perhitungannya singkat (misalnya `F = 8,99e9 × 1e-6 × 2e-6 / 0,03² = 20 N`).

## Kutipan buku (sumber materi & angka — patuhi)
## 12.9 Listrik dalam molekul dan kristal

Subbab ini mengumpulkan alat-alat bab ini untuk menjawab pertanyaan kimia: seberapa polar suatu ikatan, seberapa kuat kristal ion terikat, dan dari mana gaya antarmolekul berasal.

### Ikatan polar dan momen dipol

Dalam ikatan antara dua atom yang berbeda, elektron tertarik lebih kuat ke atom yang lebih elektronegatif. Atom itu memperoleh muatan parsial $\delta-$, dan pasangannya $\delta+$. Jika jarak ikatannya $d$, momen dipolnya $p = \delta e\,d$. Dari $p$ dan $d$ yang terukur, kita memperoleh $\delta$, yaitu **persen sifat ion** ikatan itu.

Momen dipol adalah vektor. Molekul yang ikatannya polar dapat saja **tidak** polar jika dipol-dipol ikatannya saling meniadakan: CO₂ (linear) dan CCl₄ (tetrahedral) bermomen dipol nol; H₂O (bengkok) dan NH₃ (piramida) tidak.

::: {.contoh}
**Contoh 12.43 · Seberapa ionik ikatan H–Cl?**

Molekul HCl memiliki momen dipol 1,08 D dan panjang ikatan 127 pm. Berapa muatan parsial pada tiap atom?

**Penyelesaian.** $p = (1{,}08)(3{,}336 \times 10^{-30}) = 3{,}60 \times 10^{-30}$ C·m.

$$
\delta = \frac{p}{ed} = \frac{3{,}60 \times 10^{-30}}{(1{,}602 \times 10^{-19})(1{,}27 \times 10^{-10})} = 0{,}18 .
$$

**Memahami hasil.** Jika elektron berpindah sepenuhnya (H⁺Cl⁻), momen dipolnya akan 6,1 D. Nilai terukur hanya 18% dari itu: ikatan H–Cl adalah ikatan kovalen polar. Untuk NaCl gas hitungan yang sama memberi sekitar 80%.
:::

::: {.contoh}
**Contoh 12.44 · Momen dipol molekul air**

Tiap ikatan O–H dalam air memiliki momen dipol 1,51 D, dan sudut H–O–H 104,5°. Berapa momen dipol molekulnya?

**Penyelesaian.** Kedua dipol ikatan dijumlahkan sebagai vektor. Komponen yang tegak lurus sumbu simetri saling meniadakan; komponen sepanjang sumbu menjumlah:

$$
p = 2(1{,}51)\cos\frac{104{,}5°}{2} = 2(1{,}51)(0{,}612) = 1{,}85\ \text{D}.
$$

**Memahami hasil.** Sesuai nilai terukur. Jika air linear (180°), kosinusnya nol dan molekulnya tidak polar; air akan menjadi gas pada suhu kamar dan tidak akan melarutkan garam. Bentuk bengkok itu menentukan hampir semua sifat istimewa air.
:::

### Energi kisi kristal ion

Dalam kristal ion, tiap ion berinteraksi dengan **semua** ion lain: ditarik tetangga terdekat yang berlawanan tanda, ditolak tetangga berikutnya yang sejenis, dan seterusnya. Jumlah deret itu dirangkum dalam satu bilangan, **tetapan Madelung** $M$, yang hanya bergantung pada jenis susunan kristal. Energi Coulomb tiap pasangan ion:

$$
U = -\frac{Mke^2\lvert z_+z_-\rvert}{r_0} , \qquad \text{(12.28)}
$$

dengan $r_0$ jarak tetangga terdekat dan $z$ bilangan muatan ion. Untuk susunan NaCl, $M = 1{,}748$.

::: {.contoh}
**Contoh 12.45 · Energi kisi natrium klorida**

Dalam kristal NaCl, $r_0 = 0{,}282$ nm. (a) Hitung energi Coulomb tiap pasangan ion, dalam eV dan kJ/mol. (b) Gaya tolak jarak dekat mengurangi energi ikat sekitar seperdelapannya. Taksir energi kisi dan bandingkan dengan nilai terukur, 787 kJ/mol.

**Penyelesaian.**

(a) $U = -\dfrac{(1{,}748)(1{,}440)}{0{,}282} = -8{,}93$ eV, yaitu $-861$ kJ/mol.

(b) $861 \times \tfrac78 = 754$ kJ/mol.

**Memahami hasil.** Meleset hanya 4% dari nilai terukur, dengan model yang memperlakukan ion sebagai muatan titik. Bandingkan dengan pasangan ion tunggal pada jarak yang sama (5,1 eV): kristal lebih mantap 1,75 kali, karena tiap ion ditarik banyak tetangga. Itu sebabnya zat ion membentuk kristal, bukan molekul terpisah.

Rumus (12.28) juga menjelaskan kecenderungan: MgO (muatan ±2, jarak lebih pendek) memiliki energi kisi sekitar lima kali NaCl, dan titik lebur 2852 °C.
:::

### Gaya antarmolekul

Molekul netral pun saling tarik, dan semuanya dapat dipahami dari interaksi muatan dan dipol.

| Interaksi | Energi bergantung jarak sebagai | Besar khas (kJ/mol) |
|---|---|---|
| Ion–ion | $1/r$ | 400–4000 |
| Ion–dipol | $1/r^2$ | 40–600 |
| Dipol–dipol (arah tetap) | $1/r^3$ | 5–25 |
| Ikatan hidrogen | — | 10–40 |
| Dipol–dipol terimbas, dispersi London | $1/r^6$ | 0,05–40 |

Makin "netral" pasangannya, makin cepat interaksinya melemah dengan jarak. Rumus untuk dua kasus pertama yang bukan Coulomb murni, pada susunan yang paling menguntungkan:

$$
U_\text{ion–dipol} = -\frac{k\lvert q\rvert p}{r^2}, \qquad U_\text{dipol–dipol} = -\frac{2kp_1p_2}{r^3} . \qquad \text{(12.29)}
$$

::: {.contoh}
**Contoh 12.46 · Ion dan molekul air**

Ion Na⁺ dalam larutan dikelilingi molekul air; jarak dari pusat ion ke pusat dipol air sekitar 0,24 nm. Berapa energi interaksi ion dengan satu molekul air yang dipolnya menghadap tepat ke ion?

**Penyelesaian.**

$$
U = -\frac{kep}{r^2} = -\frac{(8{,}988 \times 10^9)(1{,}602 \times 10^{-19})(6{,}17 \times 10^{-30})}{(0{,}24 \times 10^{-9})^2} = -1{,}54 \times 10^{-19}\ \text{J}.
$$

Itu $-0{,}96$ eV, atau $-93$ kJ/mol.

**Memahami hasil.** Besarnya 37 kali $k_BT$: molekul air di lapisan pertama terikat erat dan terjajar. Enam molekul air seperti itu memberi kira-kira −560 kJ/mol; entalpi hidrasi Na⁺ yang terukur −406 kJ/mol (lebih kecil karena molekul-molekul air itu saling menolak dan harus melepaskan ikatan hidrogennya semula). Energi hidrasi inilah yang "membayar" energi kisi ketika garam larut.
:::

::: {.contoh}
**Contoh 12.47 · Ikatan hidrogen dari elektrostatika**

Perlakukan dua molekul air sebagai dua dipol 1,85 D yang tersusun segaris, kepala bertemu ekor, berjarak 0,28 nm. Berapa energi interaksinya?

**Penyelesaian.**

$$
U = -\frac{2kp^2}{r^3} = -\frac{2(8{,}988 \times 10^9)(6{,}17 \times 10^{-30})^2}{(0{,}28 \times 10^{-9})^3} = -3{,}1 \times 10^{-20}\ \text{J}.
$$

Itu $-0{,}19$ eV, atau $-19$ kJ/mol.

**Memahami hasil.** Energi ikatan hidrogen dalam air yang terukur sekitar 20 kJ/mol. Model dua dipol titik yang kasar ini sudah menangkap besarnya: ikatan hidrogen sebagian besar adalah tarikan elektrostatik antara H yang $\delta+$ dan pasangan elektron bebas O yang $\delta-$. Besarnya sekitar $8\,k_BT$: cukup kuat untuk membuat air cair pada suhu kamar, cukup lemah untuk terus-menerus putus dan terbentuk kembali.
:::

::: {.terapan}
**Kaitan kimia · Satu hukum, banyak wajah**

| Gejala kimia | Wujud hukum Coulomb |
|---|---|
| Energi ionisasi, jari-jari atom | $-kZ_\text{ef}e^2/r$ dengan muatan inti efektif (perisai) |
| Ikatan ion, energi kisi | jumlah $kq_1q_2/r$ semua pasangan ion |
| Kepolaran ikatan | momen dipol $p = \delta e\,d$ |
| Kelarutan garam, kekuatan elektrolit | $U/\kappa$ dibandingkan $k_BT$ |
| Hidrasi ion | interaksi ion–dipol |
| Titik didih, ikatan hidrogen | interaksi dipol–dipol |
| Tegangan sel, elektrolisis | energi $qV$; muatan $nF$ |

Tidak ada gaya "kimia" tersendiri. Yang ada hanya gaya listrik antara inti dan elektron, yang diatur oleh mekanika kuantum (Bab 15).
:::

::: {.kuis}
**Kuis cepat 12.9**

Molekul BF₃ berbentuk segitiga datar dan NF₃ berbentuk piramida. Ikatan keduanya polar. Molekul mana yang memiliki momen dipol?
:::

## 12.11 Elektrostatika larutan: perisai ion

### Awan ion

Di subbab 12.8, pengaruh pelarut pada gaya antarion dirangkum dengan tetapan dielektrik. Tetapi dalam larutan elektrolit ada pengaruh kedua yang sama pentingnya: **ion-ion lain**. Di sekitar ion positif, ion negatif sedikit lebih sering dijumpai daripada ion positif, karena ditarik; di sekitar ion negatif sebaliknya. Gerak termal mencegah ion-ion itu menempel, tetapi rata-ratanya tiap ion dikelilingi **awan ion** yang muatan bersihnya sama besar dan berlawanan tanda (Gambar 12.10). Dari kejauhan, ion beserta awannya tampak netral: medannya **terperisai**.

Peter Debye dan Erich Hückel (1923) menghitung bahwa potensial di sekitar ion dalam larutan berbentuk

$$
V(r) = \frac{kq}{\kappa r}\,e^{-r/\lambda_D} , \qquad \text{(12.34)}
$$

dengan $\kappa$ tetapan dielektrik pelarut. Faktor eksponen memotong jangkauan gaya Coulomb pada jarak sekitar **panjang Debye** $\lambda_D$:

$$
\boxed{\lambda_D = \sqrt{\frac{\kappa\varepsilon_0k_BT}{2N_Ae^2I}}} \qquad \text{(12.35)}
$$

dengan $I$ **kekuatan ion** (dalam mol/m³ pada rumus ini):

$$
\boxed{I = \tfrac12\sum_ic_iz_i^2} \qquad \text{(12.36)}
$$

Ion bermuatan ganda menyumbang empat kali lebih banyak. Untuk air pada 25 °C, rumus (12.35) menjadi sangat sederhana: $\lambda_D \approx \dfrac{0{,}304\ \text{nm}}{\sqrt{I}}$, dengan $I$ dalam mol/L.

| Larutan | $I$ (mol/L) | $\lambda_D$ |
|---|---|---|
| Air murni ($10^{-7}$ M H⁺, OH⁻) | $10^{-7}$ | ~1 μm |
| NaCl 0,001 M | 0,001 | 9,6 nm |
| NaCl 0,01 M | 0,01 | 3,0 nm |
| Cairan tubuh (~0,15 M) | 0,15 | 0,79 nm |
| Air laut (~0,7 M) | 0,7 | 0,36 nm |

### Koefisien aktivitas

Karena tiap ion dikelilingi awan bermuatan lawan, energinya sedikit lebih rendah daripada jika ia sendirian. Akibatnya ion dalam larutan "kurang aktif" daripada yang diramalkan konsentrasinya: ia lebih sedikit menyumbang pada tekanan osmotik, potensial sel, dan kesetimbangan. Konsentrasi efektifnya, **aktivitas**, adalah $a = \gamma c$, dengan $\gamma$ **koefisien aktivitas**. Untuk larutan encer pada 25 °C, Debye dan Hückel memperoleh **hukum pembatas**:

$$
\boxed{\log\gamma_\pm = -0{,}509\,\lvert z_+z_-\rvert\sqrt{I}} \qquad \text{(12.37)}
$$

Hukum ini cukup baik sampai sekitar 0,01 mol/L; untuk larutan yang lebih pekat diperlukan koreksi.

::: {.contoh}
**Contoh 12.51 · Kekuatan ion dan panjang Debye**

Hitung kekuatan ion dan panjang Debye untuk (a) NaCl 0,010 mol/L; (b) MgSO₄ 0,010 mol/L; (c) cairan fisiologis (NaCl 0,15 mol/L).

**Penyelesaian.**

(a) $I = \tfrac12[(0{,}010)(1) + (0{,}010)(1)] = 0{,}010$ mol/L. $\lambda_D = 0{,}304/\sqrt{0{,}010} = 3{,}0$ nm.

(b) $I = \tfrac12[(0{,}010)(4) + (0{,}010)(4)] = 0{,}040$ mol/L. $\lambda_D = 1{,}5$ nm.

(c) $I = 0{,}15$ mol/L. $\lambda_D = 0{,}79$ nm.

**Memahami hasil.** Pada konsentrasi molar yang sama, garam bermuatan ganda memperisai jauh lebih kuat. Di dalam tubuh, gaya elektrostatik antara dua muatan pada protein praktis padam pada jarak lebih dari sekitar satu nanometer. Interaksi listrik dalam biologi karena itu bersifat **lokal**: hanya muatan yang bersentuhan atau hampir bersentuhan yang saling "merasakan".
:::

::: {.contoh}
**Contoh 12.52 · Koefisien aktivitas**

Hitung koefisien aktivitas rata-rata untuk (a) NaCl 0,010 mol/L; (b) CaCl₂ 0,0010 mol/L.

**Penyelesaian.**

(a) $I = 0{,}010$. $\log\gamma_\pm = -0{,}509(1)(0{,}10) = -0{,}0509$, $\gamma_\pm = 0{,}89$.

(b) $I = \tfrac12[(0{,}0010)(4) + (0{,}0020)(1)] = 0{,}0030$. $\log\gamma_\pm = -0{,}509(2)\sqrt{0{,}0030} = -0{,}0558$, $\gamma_\pm = 0{,}88$.

**Memahami hasil.** Bahkan pada larutan seencer 0,01 M, ion-ion berperilaku 11% "kurang" daripada konsentrasinya. Nilai terukur NaCl 0,010 M adalah 0,90: hukum pembatas bekerja baik di sini. Inilah alasan tabel tetapan kesetimbangan yang teliti selalu memakai aktivitas, bukan konsentrasi.
:::

::: {.contoh}
**Contoh 12.53 · Efek garam pada kelarutan**

Kelarutan AgCl dalam air murni $1{,}3 \times 10^{-5}$ mol/L. Bagaimana kelarutannya jika air mengandung KNO₃ 0,010 mol/L, garam yang tidak memiliki ion sejenis dengan AgCl?

**Penyelesaian.** $K_{sp} = a_{\text{Ag}^+}a_{\text{Cl}^-} = \gamma_\pm^2s^2$ tetap. Dalam KNO₃ 0,010 M, $I \approx 0{,}010$ dan $\gamma_\pm = 0{,}89$ (Contoh 12.52). Dalam air murni, $I$ sangat kecil dan $\gamma_\pm \approx 1$. Jadi

$$
s = \frac{1{,}3 \times 10^{-5}}{0{,}89} = 1{,}5 \times 10^{-5}\ \text{mol/L}.
$$

**Memahami hasil.** Kelarutan naik sekitar 12%, padahal KNO₃ tidak bereaksi dengan AgCl. Awan ion dari garam asing memperisai Ag⁺ dan Cl⁻ satu sama lain, sehingga mereka lebih "betah" di larutan. Gejala ini, **efek garam**, berlawanan arah dengan efek ion senama, yang menurunkan kelarutan.
:::

::: {.terapan}
**Kaitan kimia · Kestabilan koloid**

Partikel koloid (lempung, sel, tetes lemak dalam susu, protein) biasanya bermuatan di permukaannya dan dikelilingi lapisan ion bermuatan lawan setebal kira-kira $\lambda_D$. Dua partikel yang mendekat saling menolak ketika lapisan ionnya bertumpang tindih. Dalam air yang encer garamnya, $\lambda_D$ besar dan tolakan itu menjaga partikel tetap tersebar. Jika garam ditambahkan, $\lambda_D$ mengecil, tolakan hanya bekerja pada jarak sangat dekat, dan gaya tarik van der Waals menang: partikel menggumpal dan mengendap.

Inilah sebabnya delta terbentuk di muara sungai (lempung menggumpal ketika bertemu air laut), sebabnya tawas dipakai menjernihkan air (ion Al³⁺ bermuatan tiga sangat efektif menaikkan $I$), dan sebabnya protein dapat diendapkan dengan menambahkan garam pekat. Kaidah Schulze–Hardy menyatakan bahwa daya penggumpal ion bermuatan $z$ naik kira-kira sebanding dengan $z^6$.
:::

::: {.kuis}
**Kuis cepat 12.11**

Larutan A berisi NaCl 0,03 mol/L, larutan B berisi MgCl₂ 0,01 mol/L. Mana yang kekuatan ionnya lebih besar?
:::


## Sebelum menyerahkan, periksa sendiri
- Semua adegan di daftar ada, urutan dan id sesuai.
- Total narasi 5.400–6.600 karakter; setiap baris punya `# visual:`.
- Setiap sorotan muncul persis di teksnya; tidak ada angka/simbol yang ditulis sebagai angka di teks narasi.
- Semua angka sama dengan kutipan buku; hitungan baru dicek ulang.
- File `bagian-4.txt` sudah dibuat dan tautannya diberikan.
