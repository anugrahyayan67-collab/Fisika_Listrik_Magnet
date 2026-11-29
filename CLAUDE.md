# Konteks repo (untuk asisten AI)

- Video **"Listrik" versi lengkap — Fisika Umum Bab 12 Listrik Statis & Bab 13 Listrik Dinamis** (S1 Kimia UNESA) milik **Yayan** (Septian Anugrah Dwi Putra). Pengganti versi pendek `video-fisika-listrik` (seri #8). Lanjutan: video **Magnet & Induksi** versi lengkap (Bab 14) setelah kredit ElevenLabs terisi. Mesin disalin dari `video-fisika-magnet` (#9) + perbaikan versi lengkap `kuantum-12-simetri` (latar ramai, `qa-still.py`, ramp aman). Aturan umum & pelajaran teknis: repo `anugrahyayan67-collab/science-intro` → `CLAUDE.md`.
- **Versi lengkap**: dari dasar sampai mendalam, setiap subbab dibahas pelan, contoh dihitung tuntas di layar, ±70 menit, 7 bagian (22 subbab buku). Kerangka = buku Fisika Umum di repo Buku (`fisika-umum/bab12`, `bab13`).
- **Alur kerja naskah**: draf per bagian ditulis ChatGPT dari `naskah/prompt-gpt/Prompt-GPT-N.md` (untuk menghemat jatah Claude); Claude memeriksa ulang semua angka (Python), menulis ulang bagian lemah, menulis pembuka/rangkuman, lalu membuat semua adegan sendiri (tanpa subagen). Jangan menerima draf GPT tanpa cek.
- Branding: tanpa intro terpisah — judul memuat kapsul logo S + "Explore Science with Yayan"; outro SCIENTIAN + "Disusun oleh Septian Anugrah Dwi Putra".
- Gaya seri **"Lab"** (malam biru tinta + kisi cetak biru, Space Grotesk/Inter/JetBrains Mono/Source Serif 4) dengan latar **ramai**: bintang/debu berkelip, gelembung naik, rumus besar transparan yang hanyut, cincin berputar.
- **Kode warna**: muatan + = merah `C.heat`, − / elektron = biru `C.pot`, medan E = kuning `C.force`, potensial V = ungu `C.spr`, arus I = toska `C.cyan` (konvensional + → −), energi = jingga `C.kin`, hambatan/panas = merah muda `C.press`, ion = hijau `C.work`, kapasitansi/dielektrik = emas `C.gold`.
- **Semua adegan harus terus bergerak**; setiap baris narasi punya perubahan visual yang menyertainya. Cek dengan `scripts/qa-still.py`.
- **Layar penuh & menumpuk (permintaan pengguna, Nov 2026)**: video harus kaya ilustrasi, layar selalu terisi. Pengguna kecewa pada video kuantum yang kosong lalu gambar muncul sebentar hanya saat dibicarakan. Aturan: (1) satu ilustrasi utama yang besar dan hidup bertahan sepanjang adegan dan *berkembang* (bukan hilang–muncul); (2) panel kanan berisi papan catatan/kartu hitung yang *menumpuk* (baris lama tetap, diredupkan), tidak dikosongkan; (3) bila topik berganti di tengah adegan, ilustrasi lama bergeser/mengecil ke pojok sebagai sisipan, bukan lenyap ke layar kosong; (4) tambah detail sekunder (sisipan zoom, skala, label, partikel) supaya tidak ada area besar yang kosong; (5) jangan memakai `slot()` untuk menghilangkan ilustrasi utama sebelum adegan selesai.
- **Claude tidak menjalankan workflow GitHub Actions.** Setelah merge ke `main`, minta pengguna menekan *Run workflow*.
- **Batas naskah: ≤ 51.500 karakter narasi** (sisa kredit 10.953; turbo ≈ 0,2 kredit/karakter; cadangan ±6 % untuk baris ulang). `naskah/gen/gen.py` memberi peringatan bila lewat.
- **Contoh soal = alur berpikir (permintaan pengguna)**: bahas seperti profesor yang tiba-tiba ditanya: (1) ditanya apa → rumus mana yang memuatnya; (2) rumus itu butuh apa, mana yang belum ada; (3) yang belum ada dicari dari rumus lain (rantai mundur); (4) rapikan satuan dulu; (5) jalan maju menghitung sampai jawaban; (6) cek masuk akal. Di layar pakai `Plan` (peta berpikir: kotak '?' dibangun mundur, terisi angka saat maju). Panjang naskah tetap dijaga (ganti kalimat, jangan menambah).
- **Kerja bertahap**: kerjakan satu bagian (naskah atau adegan) sampai tuntas + QA, lalu berhenti dan tunggu pengguna bilang "lanjut" (kualitas bagian akhir menurun bila semua dikerjakan sekaligus).
- Narasi: ElevenLabs (`eleven_v4_turbo`, suara klon dari secret). Selalu sediakan versi tanpa narasi.

## Aturan konten & tata letak
- Rumus utama ≥ 56 px (`Formula`), satu kartu per momen; zona subtitle (bawah 180 px) bebas; margin ≥ 80 px. Komponen HTML di luar `<Stage>`.
- k = 8,99×10⁹ N·m²/C², e = 1,602×10⁻¹⁹ C, ε₀ = 8,85×10⁻¹² C²/(N·m²), F = 96 485 C/mol (sama dengan buku). Koma desimal. Angka dicek di `naskah/AUDIT.md`.
- Fisika harus benar: sejenis tolak, berlawanan tarik; F ∝ 1/r²; garis medan + → −; E = 0 di dalam konduktor; arus konvensional + → −, elektron sebaliknya; seri I sama, paralel V sama; RC 63 % pada t = τ.
- Teks TTS terpisah dari subtitle (`tts:` per baris; huruf tunggal dieja di `src/tts.ts`).
- Kemulusan: `EASE` lembut, fade keluar `EASE_IN_OUT`; tanpa ganti berdasarkan ambang (silang-pudar); tanpa CSS blur; tanpa filter pada garis lurus.

## QA
- `CHROME_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell node scripts/qa-lines.mjs out/x <adegan...>` lalu `python3 scripts/contact.py out/x out/x-s 3`.
- `scripts/qa-moments.mjs out/x adegan:baris:offset`.
- Uji kemulusan: `node scripts/qa-film.mjs out/a.mp4 0 99999 0.25` lalu `python3 scripts/qa-glitch.py out/a.mp4 0`; bagian diam: `python3 scripts/qa-still.py out/a.mp4 0`.
