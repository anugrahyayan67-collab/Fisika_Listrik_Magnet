from base import S, L

# Pembuka: teka-teki garam larut (dijawab di adegan "solvent", bagian 3), judul, peta video.
OPEN = [
S("hook", "Garam yang lenyap", "mystery", [
    L("Sebutir garam dapur itu keras. Titik lelehnya delapan ratus satu derajat Celsius, dan ion-ionnya terikat oleh energi ratusan kali energi gerak termal.", ["delapan ratus satu derajat"]),  # visual: kristal NaCl 3D berputar pelan, ion Na⁺ dan Cl⁻ bergetar kecil di kisi; termometer 801 °C
    L("Tetapi jatuhkan butir itu ke dalam segelas air, dan dalam beberapa detik ia lenyap. Ion-ionnya berpisah dengan sendirinya, tanpa dipanaskan.", ["ia lenyap"]),  # visual: butir garam jatuh ke gelas, larut; zoom ke ion-ion yang lepas dan dikelilingi air
    L("Air tidak bereaksi dengan garam, dan suhunya hampir tidak berubah. Lalu apa yang membuat gaya sekuat itu tiba-tiba menjadi begitu lemah?", ["begitu lemah"]),  # visual: tanda tanya besar di atas gelas; panah gaya antarion menyusut
    L("Jawabannya listrik. Hampir seluruh kimia adalah gaya listrik: elektron ke inti, atom ke atom, ion ke ion, molekul ke molekul.", ["Hampir seluruh kimia"]),  # visual: zoom keluar bertingkat: atom → molekul → kristal → larutan, semuanya dengan panah gaya kuning
    L("Video ini membangun listrik dari dasar sampai bisa dipakai di kimia, dan di tengah jalan kita akan menjawab teka-teki garam itu dengan satu bilangan.", ["satu bilangan"], 1.0),  # visual: angka 78,5 samar muncul lalu memudar (dijawab nanti)
], chapter=False, lead=1.6, tail=1.2),
S("title", "Listrik", "title", [], chapter=False, fixed=8),
S("roadmap", "Peta video", "wonder", [
    L("Perjalanan kita ada tujuh bagian. Tiga bagian pertama adalah listrik statis: muatan dan hukum Coulomb, medan dan hukum Gauss, lalu potensial, kapasitor, dan dielektrik.", ["listrik statis"]),  # visual: peta tujuh pulau; pulau 1–3 menyala berurutan
    L("Bagian keempat memakai semuanya untuk molekul dan larutan: momen dipol, energi kisi, ikatan hidrogen, dan awan ion.", ["molekul dan larutan"]),  # visual: pulau 4 menyala
    L("Tiga bagian terakhir adalah listrik dinamis: arus dan hambatan, rangkaian dan hukum Kirchhoff, lalu elektrolisis, sel Galvani, semikonduktor, dan sel yang sedang bekerja.", ["listrik dinamis"]),  # visual: pulau 5–7 menyala; jalur menghubungkan semua pulau
    L("Setiap rumus akan kita bangun, setiap contoh kita hitung sampai selesai. Ambil kertas, dan mari mulai dari benda paling sederhana: muatan.", ["hitung sampai selesai"], 1.0),  # visual: pena menggambar garis; kamera terbang ke pulau 1
], chapter=False, lead=0.8, tail=1.4),
]
