// Naskah narasi "Listrik yang Bergerak" — Fisika Umum: Magnet.
// Setiap adegan berisi baris narasi. Durasi baris dihitung otomatis dari jumlah
// suku kata (lihat timeline.ts) atau dari rekaman suara bila sudah ada,
// jadi cukup ubah teks di sini: visual, subtitle, dan musik ikut menyesuaikan.
//
// Aturan menulis teks narasi (dibaca mesin TTS):
//  - angka & simbol ditulis sebagai kata ("dua puluh meter per detik"),
//  - rumus ditulis sebagai kalimat; rumus rapi tampil di layar (komponen Formula).
// Angka sudah dicek di naskah/AUDIT.md (g = 10 m/s², ρ air = 1000 kg/m³, p_atm = 100 kPa, kecuali disebut lain).
//
// hl     : kata/frasa yang disorot pada subtitle
// pause  : jeda (detik) SETELAH baris dibacakan
// lead   : jeda (detik) sebelum baris pertama adegan
// tail   : jeda (detik) setelah baris terakhir adegan
// fixed  : durasi tetap (detik) untuk adegan tanpa narasi

export type Line = {
  text: string;
  /** Teks khusus TTS (opsional). Bila kosong, dibuat otomatis oleh src/tts.ts. */
  tts?: string;
  hl?: string[];
  pause?: number;
};

export type SceneScript = {
  id: string;
  chapter: string; // nomor bab di heading, "" untuk tanpa heading
  part?: 1 | 2 | 3 | 4 | 5 | 6 | 7; // 7 bagian (lihat ChapterHeading PARTS)
  title: string;
  lines: Line[];
  lead?: number;
  tail?: number;
  fixed?: number;
  mood: 'mystery' | 'title' | 'wonder' | 'build' | 'tension' | 'bright' | 'resolve' | 'outro';
};

export const SCRIPT: SceneScript[] = [
  {
    "id": "hook",
    "chapter": "",
    "title": "Garam yang lenyap",
    "mood": "mystery",
    "lead": 1.6,
    "tail": 1.2,
    "lines": [
      {
        "text": "Sebutir garam dapur itu keras. Titik lelehnya delapan ratus satu derajat Celsius, dan ion-ionnya terikat oleh energi ratusan kali energi gerak termal.",
        "hl": [
          "delapan ratus satu derajat"
        ],
        "pause": 0.7
      },
      {
        "text": "Tetapi jatuhkan butir itu ke dalam segelas air, dan dalam beberapa detik ia lenyap. Ion-ionnya berpisah dengan sendirinya, tanpa dipanaskan.",
        "hl": [
          "ia lenyap"
        ],
        "pause": 0.7
      },
      {
        "text": "Air tidak bereaksi dengan garam, dan suhunya hampir tidak berubah. Lalu apa yang membuat gaya sekuat itu tiba-tiba menjadi begitu lemah?",
        "hl": [
          "begitu lemah"
        ],
        "pause": 0.7
      },
      {
        "text": "Jawabannya listrik. Hampir seluruh kimia adalah gaya listrik: elektron ke inti, atom ke atom, ion ke ion, molekul ke molekul.",
        "hl": [
          "Hampir seluruh kimia"
        ],
        "pause": 0.7
      },
      {
        "text": "Video ini membangun listrik dari dasar sampai bisa dipakai di kimia, dan di tengah jalan kita akan menjawab teka-teki garam itu dengan satu bilangan.",
        "hl": [
          "satu bilangan"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "title",
    "chapter": "",
    "title": "Listrik",
    "mood": "title",
    "fixed": 8,
    "lines": []
  },
  {
    "id": "roadmap",
    "chapter": "",
    "title": "Peta video",
    "mood": "wonder",
    "lead": 0.8,
    "tail": 1.4,
    "lines": [
      {
        "text": "Perjalanan kita ada tujuh bagian. Tiga bagian pertama adalah listrik statis: muatan dan hukum Coulomb, medan dan hukum Gauss, lalu potensial, kapasitor, dan dielektrik.",
        "hl": [
          "listrik statis"
        ],
        "pause": 0.7
      },
      {
        "text": "Bagian keempat memakai semuanya untuk molekul dan larutan: momen dipol, energi kisi, ikatan hidrogen, dan awan ion.",
        "hl": [
          "molekul dan larutan"
        ],
        "pause": 0.7
      },
      {
        "text": "Tiga bagian terakhir adalah listrik dinamis: arus dan hambatan, rangkaian dan hukum Kirchhoff, lalu elektrolisis, sel Galvani, semikonduktor, dan sel yang sedang bekerja.",
        "hl": [
          "listrik dinamis"
        ],
        "pause": 0.7
      },
      {
        "text": "Setiap rumus akan kita bangun, setiap contoh kita hitung sampai selesai. Ambil kertas, dan mari mulai dari benda paling sederhana: muatan.",
        "hl": [
          "hitung sampai selesai"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "charge",
    "chapter": "01",
    "title": "Dua jenis muatan",
    "mood": "wonder",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang kita gosok penggaris plastik pada rambut kering. Mengapa sobekan kertas terangkat sebelum penggaris menyentuhnya?",
        "hl": [
          "sebelum penggaris menyentuhnya"
        ],
        "pause": 0.7
      },
      {
        "text": "Gantung dua penggaris plastik yang sudah digosok dengan cara yang sama. Keduanya saling menolak.",
        "hl": [
          "saling menolak"
        ],
        "pause": 0.7
      },
      {
        "text": "Dekatkan batang kaca positif ke penggaris negatif. Keduanya saling menarik.",
        "hl": [
          "saling menarik"
        ],
        "pause": 0.7
      },
      {
        "text": "Di dalam inti, proton bermuatan positif dan neutron netral. Muatan elektron sama besar dengan muatan proton, tetapi negatif.",
        "hl": [
          "sama besar"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada atom tembaga netral, muatan dua puluh sembilan proton mengimbangi muatan dua puluh sembilan elektron.",
        "hl": [
          "mengimbangi"
        ],
        "pause": 0.7
      },
      {
        "text": "Jumlahnya nol coulomb. Coulomb adalah satuan muatan.",
        "hl": [
          "nol coulomb"
        ],
        "pause": 1.0
      },
      {
        "text": "Saat bergesekan, rambut kehilangan elektron dan menjadi positif. Penggaris menerima elektron itu dan menjadi negatif.",
        "hl": [
          "menerima elektron"
        ],
        "pause": 0.7
      },
      {
        "text": "Dua benda yang bermuatan sejenis saling menolak, sedangkan yang berlainan tanda saling menarik.",
        "hl": [
          "berlainan tanda"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "quantize",
    "chapter": "02",
    "title": "Terkuantisasi dan kekal",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang kita hitung elektron yang berpindah. Besar muatan elektron, e, sekitar satu koma enam nol dua kali sepuluh pangkat minus sembilan belas coulomb.",
        "hl": [
          "muatan elektron"
        ],
        "pause": 0.7
      },
      {
        "text": "Muatan bersih q sama dengan n kali e. Bilangan bulat n negatif jika elektron berlebih, positif jika elektron berkurang.",
        "hl": [
          "Bilangan bulat"
        ],
        "pause": 0.7
      },
      {
        "text": "Contoh pertama: bola bermuatan minus satu mikrocoulomb. Ditanya: berapa elektron berlebih? Rumus yang menghubungkan muatan dengan jumlah elektron adalah q sama dengan n e, jadi n sama dengan q dibagi e.",
        "hl": [
          "Ditanya"
        ],
        "pause": 0.7
      },
      {
        "text": "Satuan dulu: mikro berarti sepuluh pangkat minus enam. Satu kali sepuluh pangkat minus enam dibagi satu koma enam nol dua kali sepuluh pangkat minus sembilan belas memberi sekitar enam koma dua kali sepuluh pangkat dua belas elektron.",
        "hl": [
          "Satuan dulu"
        ],
        "pause": 1.0
      },
      {
        "text": "Contoh kedua lebih panjang: keping tembaga tiga gram bermuatan positif lima puluh nanocoulomb. Ditanya: berapa bagian elektronnya yang hilang? Pecahan butuh dua angka: elektron yang hilang dan elektron total.",
        "hl": [
          "Pecahan butuh dua angka"
        ],
        "pause": 0.7
      },
      {
        "text": "Elektron yang hilang mudah: lima puluh nanocoulomb dibagi e. Elektron total belum ada. Untuk itu kita butuh jumlah atom, dan untuk jumlah atom kita butuh mol.",
        "hl": [
          "butuh mol"
        ],
        "pause": 0.7
      },
      {
        "text": "Sekarang jalan maju. Mol sama dengan tiga gram dibagi enam puluh tiga koma lima lima. Kali tetapan Avogadro, sekitar dua koma delapan kali sepuluh pangkat dua puluh dua atom. Kali dua puluh sembilan, sekitar delapan koma dua kali sepuluh pangkat dua puluh tiga elektron.",
        "hl": [
          "jalan maju"
        ],
        "pause": 0.7
      },
      {
        "text": "Bagi keduanya: hanya sekitar empat dari sepuluh triliun elektron yang hilang. Benda bermuatan pun hampir sempurna netral.",
        "hl": [
          "empat dari sepuluh triliun"
        ],
        "pause": 1.0
      },
      {
        "text": "Contoh ketiga: berapa muatan untuk mengendapkan satu gram tembaga? Muatan dan jumlah zat dihubungkan tetapan Faraday: Q sama dengan z n F. Yang belum ada hanya n, yaitu massa dibagi massa molar, nol koma nol satu lima tujuh mol.",
        "hl": [
          "tetapan Faraday"
        ],
        "pause": 0.7
      },
      {
        "text": "Ion tembaga butuh dua elektron, jadi z sama dengan dua. Q sama dengan dua kali nol koma nol satu lima tujuh kali sembilan puluh enam ribu empat ratus delapan puluh lima, sekitar tiga ribu empat puluh coulomb. Muatan selalu kelipatan e, dan jumlahnya kekal.",
        "hl": [
          "kelipatan e"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "conductor",
    "chapter": "03",
    "title": "Konduktor dan isolator",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang kita dekatkan batang kaca positif ke bola logam netral. Mengapa bola tertarik sebelum menyentuh kaca?",
        "hl": [
          "sebelum menyentuh kaca"
        ],
        "pause": 0.7
      },
      {
        "text": "Elektron bebas dalam logam bergerak mendekati batang. Sisi yang jauh pun kekurangan elektron.",
        "hl": [
          "Elektron bebas"
        ],
        "pause": 0.7
      },
      {
        "text": "Jumlahkan muatan kedua sisi bola. Kelebihan dan kekurangan elektron saling mengimbangi, jadi hasilnya nol coulomb.",
        "hl": [
          "nol coulomb"
        ],
        "pause": 1.0
      },
      {
        "text": "Untuk memuati bola melalui induksi, tahan batang di tempat. Hubungkan bola ke bumi agar elektron mengalir dari bumi ke bola.",
        "hl": [
          "dari bumi ke bola"
        ],
        "pause": 0.7
      },
      {
        "text": "Putuskan sambungan ke bumi dahulu, baru jauhkan batang. Bola kini kelebihan elektron dan bermuatan negatif.",
        "hl": [
          "kelebihan elektron"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam elektrolit, ion bebas berpindah. Pada isolator seperti kertas, elektron terikat tetapi bisa bergeser sedikit dalam molekul.",
        "hl": [
          "elektron terikat"
        ],
        "pause": 0.7
      },
      {
        "text": "Sisir negatif mendorong elektron menjauh. Sisi dekat tiap molekul menjadi sedikit positif dan sisi jauh sedikit negatif.",
        "hl": [
          "sedikit positif"
        ],
        "pause": 0.7
      },
      {
        "text": "Kertas netral tertarik karena polarisasi membuat tarikan pada sisi dekat lebih kuat daripada tolakan pada sisi jauh.",
        "hl": [
          "tarikan pada sisi dekat"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "coulomb",
    "chapter": "04",
    "title": "Hukum Coulomb",
    "mood": "build",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang kita ukur gaya dua bola bermuatan dengan neraca puntir. Makin kuat gayanya, makin jauh benang terpuntir.",
        "hl": [
          "neraca puntir"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk dua muatan titik yang diam di ruang hampa, besar gaya sama dengan k kali nilai mutlak hasil kali kedua muatan, dibagi kuadrat jaraknya.",
        "hl": [
          "nilai mutlak"
        ],
        "pause": 0.7
      },
      {
        "text": "Tetapan k bergantung pada permitivitas ruang hampa, epsilon nol. Jika jarak menjadi dua kali semula, gaya tinggal seperempat.",
        "hl": [
          "gaya tinggal seperempat"
        ],
        "pause": 0.7
      },
      {
        "text": "Contoh: positif tiga dan negatif lima mikrocoulomb terpisah dua puluh sentimeter. Ditanya gayanya. Rumus Coulomb butuh q satu, q dua, dan r. Semuanya ada, tetapi satuannya belum SI, jadi ubah dulu: mikrocoulomb ke coulomb, sentimeter ke meter.",
        "hl": [
          "ubah dulu"
        ],
        "pause": 0.7,
        "tts": "Contoh: positif tiga dan negatif lima mikrocoulomb terpisah dua puluh sentimeter. Ditanya gayanya. Rumus Coulomb butuh q satu, q dua, dan r. Semuanya ada, tetapi satuannya belum es i, jadi ubah dulu: mikrocoulomb ke coulomb, sentimeter ke meter."
      },
      {
        "text": "Baru masukkan ke rumus. Hasilnya sekitar tiga koma empat newton, tarik-menarik. Cek akal sehat: beberapa newton untuk muatan mikro sejarak sejengkal, besarnya wajar.",
        "hl": [
          "Cek akal sehat"
        ],
        "pause": 1.0
      },
      {
        "text": "Untuk proton dan elektron dalam hidrogen, ambil jarak lima koma dua sembilan kali sepuluh pangkat minus sebelas meter.",
        "hl": [
          "proton dan elektron"
        ],
        "pause": 0.7
      },
      {
        "text": "Tarikannya sekitar delapan koma dua kali sepuluh pangkat minus delapan newton. Untuk gravitasi, pembilangnya menjadi tetapan gravitasi kali hasil kali kedua massa.",
        "hl": [
          "kedua massa"
        ],
        "pause": 0.7
      },
      {
        "text": "Gaya gravitasi sekitar tiga koma enam kali sepuluh pangkat minus empat puluh tujuh newton, sehingga gaya listrik sekitar dua koma tiga kali sepuluh pangkat tiga puluh sembilan kali lebih kuat.",
        "hl": [
          "gaya listrik"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "superpose",
    "chapter": "05",
    "title": "Asas superposisi",
    "mood": "tension",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Bila ada banyak muatan, gaya dari masing-masing dihitung sendiri-sendiri, lalu dijumlahkan sebagai panah.",
        "hl": [
          "dijumlahkan sebagai panah"
        ],
        "pause": 0.7
      },
      {
        "text": "Letakkan muatan positif empat, negatif dua, dan positif tiga mikrocoulomb segaris di posisi nol, tiga puluh, dan lima puluh sentimeter.",
        "hl": [
          "segaris"
        ],
        "pause": 0.7
      },
      {
        "text": "Ditanya gaya total pada muatan ketiga. Gaya total butuh dua gaya, dan tiap gaya butuh jaraknya. Jadi langkah pertama justru jarak: nol koma lima dan nol koma dua meter.",
        "hl": [
          "langkah pertama justru jarak"
        ],
        "pause": 0.7
      },
      {
        "text": "Lalu tiap gaya: nol koma empat tiga newton ke kanan dan satu koma tiga lima newton ke kiri. Dengan kanan positif, totalnya minus nol koma sembilan dua newton, ke kiri.",
        "hl": [
          "totalnya minus"
        ],
        "pause": 1.0
      },
      {
        "text": "Dua muatan positif, empat dan satu mikrocoulomb, terpisah tiga puluh sentimeter. Di mana gaya pada muatan uji saling meniadakan?",
        "hl": [
          "saling meniadakan"
        ],
        "pause": 0.7
      },
      {
        "text": "Berpikir dulu sebelum menghitung: di luar pasangan itu kedua gaya searah, jadi titiknya pasti di antara. Agar sama besar, jarak ke muatan yang empat kali lebih besar harus dua kali lebih jauh. Jadi dua puluh sentimeter dari muatan besar.",
        "hl": [
          "Berpikir dulu sebelum menghitung"
        ],
        "pause": 1.0
      },
      {
        "text": "Kini semua muatan dalam mikrocoulomb. Taruh positif dua di titik asal, positif tiga di kanannya sejauh tiga puluh sentimeter, dan negatif empat di atasnya sejauh empat puluh sentimeter.",
        "hl": [
          "di titik asal"
        ],
        "pause": 0.7
      },
      {
        "text": "Di titik asal, tolakan ke kiri sekitar nol koma enam nol newton dan tarikan ke atas sekitar nol koma empat lima newton.",
        "hl": [
          "tarikan ke atas"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari segitiga siku-siku, resultannya sekitar nol koma tujuh lima newton dengan arah sekitar tiga puluh tujuh derajat ke atas dari arah kiri.",
        "hl": [
          "ke atas dari arah kiri"
        ],
        "pause": 1.0
      },
      {
        "text": "Superposisi menjumlahkan gaya sebagai vektor, lengkap dengan arahnya.",
        "hl": [
          "sebagai vektor"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "ionforce",
    "chapter": "06",
    "title": "Gaya antara dua ion",
    "mood": "resolve",
    "part": 1,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Soal klasik: dua bola bermuatan sama digantung dan saling menolak. Ditanya muatannya. Mulai dari yang ditanya: muatan ada di hukum Coulomb, yang butuh F dan r.",
        "hl": [
          "Mulai dari yang ditanya"
        ],
        "pause": 0.7
      },
      {
        "text": "Diketahui massa tiap bola dua gram, tali lima puluh sentimeter, dan tiap tali menyimpang sepuluh derajat. F dan r tidak diberikan, jadi keduanya harus dicari dulu.",
        "hl": [
          "harus dicari dulu"
        ],
        "pause": 0.7
      },
      {
        "text": "F dicari dari keseimbangan. Bola diam, jadi komponen tegangan tali mengimbangi berat dan gaya listrik. Bagi kedua persamaan, tegangan hilang, dan F sama dengan m g tangen theta.",
        "hl": [
          "dari keseimbangan"
        ],
        "pause": 0.7
      },
      {
        "text": "r dicari dari geometri: dua kali L sinus theta. Sekarang jalan maju: F sekitar tiga koma empat enam milinewton, r sekitar nol koma satu tujuh empat meter.",
        "hl": [
          "dari geometri"
        ],
        "pause": 0.7
      },
      {
        "text": "Terakhir, balik rumus Coulomb: muatan sama dengan akar F kali r kuadrat dibagi k, sekitar nol koma satu satu mikrocoulomb. Rantainya: muatan butuh F dan r, F dari keseimbangan, r dari geometri.",
        "hl": [
          "Rantainya"
        ],
        "pause": 1.0
      },
      {
        "text": "Dalam natrium klorida fase gas, jarak antarion nol koma dua tiga enam nanometer. Muatan keduanya sama besar dengan e dan berlawanan tanda.",
        "hl": [
          "berlawanan tanda"
        ],
        "pause": 0.7
      },
      {
        "text": "Bagi k kali e kuadrat dengan kuadrat jarak itu. Gaya tariknya sekitar empat koma satu nanonewton.",
        "hl": [
          "empat koma satu nanonewton"
        ],
        "pause": 1.0
      },
      {
        "text": "Pada jarak antarion yang begitu pendek, tarikan dua muatan elementer ini sekitar sepuluh pangkat enam belas kali berat ion natrium.",
        "hl": [
          "berat ion natrium"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "field",
    "chapter": "07",
    "title": "Dari gaya ke medan",
    "mood": "wonder",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Hukum Coulomb menyimpan teka-teki: bagaimana muatan di sini bisa mendorong muatan di sana, padahal di antaranya kosong?",
        "hl": [
          "teka-teki"
        ],
        "pause": 0.7
      },
      {
        "text": "Jawaban fisika modern: muatan mengubah ruang di sekitarnya. Perubahan itu kita sebut medan listrik, dan muatan lain merasakan medan di tempatnya sendiri.",
        "hl": [
          "medan listrik"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk mengukurnya, kita pakai muatan uji positif yang sangat kecil, supaya tidak menggeser muatan sumber.",
        "hl": [
          "muatan uji positif"
        ],
        "pause": 0.7
      },
      {
        "text": "Gandakan muatan uji, gayanya ikut berlipat dua. Perbandingan gaya terhadap muatan tetap sama. Perbandingan inilah medan: E sama dengan F per q nol, satuannya newton per coulomb.",
        "hl": [
          "newton per coulomb"
        ],
        "pause": 0.7
      },
      {
        "text": "Medan adalah vektor. Arahnya adalah arah gaya pada muatan positif. Muatan negatif di titik yang sama didorong ke arah sebaliknya.",
        "hl": [
          "arah sebaliknya"
        ],
        "pause": 1.0
      },
      {
        "text": "Untuk muatan titik, gabungkan dengan hukum Coulomb: E sama dengan k kali Q dibagi r kuadrat. Medan melemah dengan kuadrat jarak, sama seperti gayanya.",
        "hl": [
          "kuadrat jarak"
        ],
        "pause": 0.7
      },
      {
        "text": "Contoh: tiga puluh sentimeter dari muatan positif lima nanocoulomb. Medannya sekitar lima ratus newton per coulomb, mengarah keluar.",
        "hl": [
          "lima ratus newton per coulomb"
        ],
        "pause": 0.7
      },
      {
        "text": "Elektron yang diletakkan di sana merasakan gaya e kali E, sekitar delapan kali sepuluh pangkat minus tujuh belas newton, menuju sumber.",
        "hl": [
          "menuju sumber"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila ada banyak sumber, medannya dijumlahkan sebagai vektor. Di tengah dua muatan berlawanan enam nanocoulomb yang terpisah sepuluh sentimeter, kedua medan searah, totalnya sekitar empat puluh tiga ribu newton per coulomb.",
        "hl": [
          "dijumlahkan sebagai vektor"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "fieldlines",
    "chapter": "08",
    "title": "Garis medan",
    "mood": "build",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Panah di setiap titik terlalu ramai untuk digambar. Faraday punya cara yang lebih indah: garis medan.",
        "hl": [
          "garis medan"
        ],
        "pause": 0.7
      },
      {
        "text": "Aturannya ada tiga. Pertama, garis singgung di setiap titik menunjukkan arah medan.",
        "hl": [
          "garis singgung"
        ],
        "pause": 0.7
      },
      {
        "text": "Kedua, garis keluar dari muatan positif dan masuk ke muatan negatif. Banyaknya garis sebanding dengan besar muatan.",
        "hl": [
          "sebanding dengan besar muatan"
        ],
        "pause": 0.7
      },
      {
        "text": "Ketiga, garis makin rapat di tempat medannya kuat. Garis tidak pernah berpotongan, sebab di satu titik medan hanya punya satu arah.",
        "hl": [
          "tidak pernah berpotongan"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada dipol, garis melengkung dari positif ke negatif. Pada dua muatan sejenis, garis saling menghindar dan ada titik di antaranya yang kosong dari garis.",
        "hl": [
          "saling menghindar"
        ],
        "pause": 0.7
      },
      {
        "text": "Titik bermedan nol bisa dihitung. Taruh positif sembilan nanocoulomb di titik nol dan negatif empat nanocoulomb di sepuluh sentimeter.",
        "hl": [
          "Titik bermedan nol"
        ],
        "pause": 0.7
      },
      {
        "text": "Di antara keduanya, kedua medan searah, jadi tak mungkin nol. Di kiri muatan positif, muatan besar selalu menang. Jadi carilah di kanan muatan negatif.",
        "hl": [
          "kanan muatan negatif"
        ],
        "pause": 0.7
      },
      {
        "text": "Samakan besar kedua medan. Karena sembilan dibanding empat sama dengan tiga kuadrat dibanding dua kuadrat, jarak ke muatan positif harus satu setengah kali jarak ke muatan negatif.",
        "hl": [
          "satu setengah kali"
        ],
        "pause": 0.7
      },
      {
        "text": "Selisih kedua jarak sepuluh sentimeter. Maka titik itu berada di tiga puluh sentimeter, dua puluh sentimeter di kanan muatan negatif.",
        "hl": [
          "tiga puluh sentimeter"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "dipole",
    "chapter": "09",
    "title": "Dipol listrik",
    "mood": "wonder",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sepasang muatan sama besar dan berlawanan tanda, terpisah jarak kecil, disebut dipol listrik. Molekul air adalah dipol.",
        "hl": [
          "dipol listrik"
        ],
        "pause": 0.7
      },
      {
        "text": "Ukurannya adalah momen dipol p, yaitu muatan kali jarak pisah. Arahnya dari negatif ke positif. Satuannya coulomb meter, dan di kimia sering dipakai debye.",
        "hl": [
          "momen dipol"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam medan seragam, gaya pada kedua ujung sama besar dan berlawanan, sehingga gaya totalnya nol. Tetapi keduanya membentuk kopel yang memutar dipol.",
        "hl": [
          "memutar dipol"
        ],
        "pause": 0.7
      },
      {
        "text": "Torsinya p E sinus theta, dan energi potensialnya minus p E kosinus theta. Energi terendah tercapai saat dipol searah medan.",
        "hl": [
          "searah medan"
        ],
        "pause": 0.7
      },
      {
        "text": "Jauh dari dipol, medan kedua muatan hampir saling meniadakan. Sisanya turun sebanding dengan satu per r pangkat tiga, lebih cepat daripada medan muatan tunggal.",
        "hl": [
          "r pangkat tiga"
        ],
        "pause": 1.0
      },
      {
        "text": "Bandingkan dengan medan di dalam atom. Pada jarak lima koma dua sembilan kali sepuluh pangkat minus sebelas meter, proton memberi medan sekitar lima kali sepuluh pangkat sebelas newton per coulomb.",
        "hl": [
          "di dalam atom"
        ],
        "pause": 0.7
      },
      {
        "text": "Molekul air berjarak tiga persepuluh nanometer dari tetangganya merasakan medan sekitar empat miliar newton per coulomb dari dipol air itu.",
        "hl": [
          "empat miliar"
        ],
        "pause": 0.7
      },
      {
        "text": "Dapatkah medan luar menjajarkan molekul air? Medan sejuta newton per coulomb memberi energi penjajaran hanya sekitar satu setengah perseribu energi termal pada suhu kamar.",
        "hl": [
          "satu setengah perseribu"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi gerak termal menang telak. Molekul air dalam medan semacam itu tetap hampir acak, hanya sedikit lebih condong ke arah medan.",
        "hl": [
          "hampir acak"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "motion",
    "chapter": "10",
    "title": "Gerak muatan dalam medan",
    "mood": "build",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Di antara dua pelat sejajar bermuatan berlawanan, medannya seragam. Muatan di sana merasakan gaya tetap, jadi percepatannya juga tetap: q E dibagi m.",
        "hl": [
          "percepatannya juga tetap"
        ],
        "pause": 0.7
      },
      {
        "text": "Ini persis seperti benda jatuh bebas, hanya gravitasinya diganti gaya listrik. Semua rumus gerak lurus berubah beraturan bisa langsung dipakai.",
        "hl": [
          "jatuh bebas"
        ],
        "pause": 0.7
      },
      {
        "text": "Lepaskan elektron dari diam dalam medan dua puluh ribu newton per coulomb. Percepatannya sekitar tiga koma lima kali sepuluh pangkat lima belas meter per sekon kuadrat, melawan arah medan.",
        "hl": [
          "melawan arah medan"
        ],
        "pause": 0.7
      },
      {
        "text": "Setelah menempuh satu sentimeter, lajunya sekitar delapan koma empat juta meter per sekon, dicapai hanya dalam dua koma empat nanosekon.",
        "hl": [
          "dua koma empat nanosekon"
        ],
        "pause": 0.7
      },
      {
        "text": "Sekarang elektron masuk mendatar dengan laju dua kali sepuluh pangkat tujuh meter per sekon, ke pelat sepanjang empat sentimeter bermedan sepuluh ribu newton per coulomb.",
        "hl": [
          "masuk mendatar"
        ],
        "pause": 0.7
      },
      {
        "text": "Gerak mendatarnya tetap, gerak tegaknya dipercepat. Hasilnya lintasan parabola, seperti bola yang dilempar mendatar.",
        "hl": [
          "lintasan parabola"
        ],
        "pause": 0.7
      },
      {
        "text": "Waktu di antara pelat dua nanosekon. Di ujung pelat elektron sudah turun sekitar tiga koma lima milimeter, dan arahnya membelok sekitar sepuluh derajat.",
        "hl": [
          "sepuluh derajat"
        ],
        "pause": 1.0
      },
      {
        "text": "Millikan memakai prinsip yang sama untuk menimbang muatan. Tetes minyak berjari-jari satu mikrometer dengan tiga elektron berlebih melayang bila medannya sekitar tujuh puluh tujuh ribu newton per coulomb.",
        "hl": [
          "menimbang muatan"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari ribuan tetes, muatannya selalu kelipatan bilangan bulat dari satu nilai: muatan elementer e.",
        "hl": [
          "kelipatan bilangan bulat"
        ],
        "pause": 1.0
      },
      {
        "text": "Di dalam larutan, ion natrium dalam medan seribu newton per coulomb merasakan gaya sekitar satu koma enam kali sepuluh pangkat minus enam belas newton.",
        "hl": [
          "Di dalam larutan"
        ],
        "pause": 0.7
      },
      {
        "text": "Tetapi air menghambatnya, sehingga ion tidak terus dipercepat. Ia hanyut dengan laju tetap, hanya sekitar lima perseratus milimeter per sekon.",
        "hl": [
          "hanyut dengan laju tetap"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "flux",
    "chapter": "11",
    "title": "Fluks listrik",
    "mood": "bright",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Untuk memahami hukum Gauss, kita perlu satu besaran baru: fluks listrik, ukuran banyaknya garis medan yang menembus sebuah permukaan.",
        "hl": [
          "fluks listrik"
        ],
        "pause": 0.7
      },
      {
        "text": "Bayangkan bingkai di tengah hujan. Bila bingkai menghadap hujan, air yang lewat paling banyak. Bila dimiringkan, makin sedikit, dan bila sejajar, tidak ada sama sekali.",
        "hl": [
          "tengah hujan"
        ],
        "pause": 0.7
      },
      {
        "text": "Fluks sama dengan E kali A kali kosinus theta, dengan theta sudut antara medan dan garis normal, garis yang tegak lurus permukaan.",
        "hl": [
          "garis normal"
        ],
        "pause": 0.7
      },
      {
        "text": "Medan lima ratus newton per coulomb menembus bingkai nol koma dua meter persegi yang normalnya miring enam puluh derajat. Fluksnya lima ratus kali nol koma dua kali setengah, yaitu lima puluh newton meter persegi per coulomb.",
        "hl": [
          "lima puluh newton meter persegi per coulomb"
        ],
        "pause": 1.0
      },
      {
        "text": "Untuk permukaan tertutup, seperti balon, normal selalu dipilih mengarah ke luar. Garis yang keluar memberi fluks positif, garis yang masuk memberi fluks negatif.",
        "hl": [
          "permukaan tertutup"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila muatan berada di luar balon, setiap garis yang masuk pasti keluar lagi. Fluks bersihnya nol.",
        "hl": [
          "Fluks bersihnya nol"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "gauss",
    "chapter": "12",
    "title": "Hukum Gauss",
    "mood": "build",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Hukum Gauss berbunyi: fluks bersih melalui permukaan tertutup apa pun sama dengan muatan di dalamnya dibagi epsilon nol.",
        "hl": [
          "permukaan tertutup apa pun"
        ],
        "pause": 0.7
      },
      {
        "text": "Mengapa bentuknya tidak berpengaruh? Ambil bola di sekitar muatan titik. Luas bola naik sebanding r kuadrat, sedangkan medan turun sebanding satu per r kuadrat.",
        "hl": [
          "bentuknya tidak berpengaruh"
        ],
        "pause": 0.7
      },
      {
        "text": "Hasil kalinya tetap: k Q per r kuadrat kali empat pi r kuadrat sama dengan Q per epsilon nol. Jumlah garis yang menembus tidak berubah, berapa pun ukuran atau bentuk permukaannya.",
        "hl": [
          "tidak berubah"
        ],
        "pause": 1.0
      },
      {
        "text": "Kekuatan hukum ini muncul bila muatan tersusun setangkup. Ambil kulit bola berjari-jari sepuluh sentimeter bermuatan positif lima puluh nanocoulomb.",
        "hl": [
          "setangkup"
        ],
        "pause": 0.7
      },
      {
        "text": "Di dalam kulit, pada lima sentimeter, bola Gauss tidak mengurung muatan apa pun. Medannya nol.",
        "hl": [
          "Medannya nol"
        ],
        "pause": 0.7
      },
      {
        "text": "Di luar, pada dua puluh sentimeter, seluruh muatan terkurung. Medannya sekitar sebelas ribu newton per coulomb, persis seperti muatan titik di pusat.",
        "hl": [
          "muatan titik di pusat"
        ],
        "pause": 0.7
      },
      {
        "text": "Inti emas berjari-jari sekitar tujuh femtometer memuat tujuh puluh sembilan proton. Di permukaannya, medannya sekitar dua kali sepuluh pangkat dua puluh satu newton per coulomb, miliaran kali medan di dalam atom hidrogen.",
        "hl": [
          "Inti emas"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk kawat panjang, pilih tabung seporos. Medannya sebanding satu per r: pada lima sentimeter dari kawat bermuatan dua nanocoulomb per meter, sekitar tujuh ratus dua puluh newton per coulomb.",
        "hl": [
          "tabung seporos"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk bidang luas bermuatan seragam, hasilnya mengejutkan: medannya sigma per dua epsilon nol, sama besar di mana pun, tidak bergantung pada jarak.",
        "hl": [
          "tidak bergantung pada jarak"
        ],
        "pause": 1.0
      },
      {
        "text": "Dua bidang berlawanan muatan, seperti pelat kapasitor, menjumlahkan medannya di antara pelat dan saling meniadakan di luar. Itulah asal medan seragam yang kita pakai tadi.",
        "hl": [
          "asal medan seragam"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "conductorE",
    "chapter": "13",
    "title": "Konduktor dalam kesetimbangan",
    "mood": "resolve",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sekarang letakkan sepotong logam di dalam medan. Elektron bebasnya langsung bergeser melawan medan dan menumpuk di satu sisi, meninggalkan sisi lain bermuatan positif.",
        "hl": [
          "Elektron bebasnya"
        ],
        "pause": 0.7
      },
      {
        "text": "Muatan yang terpisah itu membuat medan sendiri yang melawan medan luar. Elektron baru berhenti bergeser ketika kedua medan saling meniadakan di dalam logam.",
        "hl": [
          "saling meniadakan"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi dalam kesetimbangan, medan di dalam konduktor nol. Ini terjadi dalam waktu yang sangat singkat, jauh di bawah sepersejuta detik.",
        "hl": [
          "medan di dalam konduktor nol"
        ],
        "pause": 1.0
      },
      {
        "text": "Dari sini mengikuti dua hal. Muatan berlebih selalu berada di permukaan, dan medan tepat di luar permukaan selalu tegak lurus pada permukaan.",
        "hl": [
          "tegak lurus pada permukaan"
        ],
        "pause": 0.7
      },
      {
        "text": "Rongga di dalam selubung logam pun terlindung dari medan statis luar. Itulah sangkar Faraday, alasan ponsel kehilangan sinyal di dalam lift logam.",
        "hl": [
          "sangkar Faraday"
        ],
        "pause": 0.7
      },
      {
        "text": "Berapa muatan yang bisa ditampung bola logam? Udara mulai menghantar, terjadi percikan, bila medannya sekitar tiga juta newton per coulomb.",
        "hl": [
          "percikan"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk bola berjari-jari sepuluh sentimeter, muatan maksimumnya E kali R kuadrat dibagi k, sekitar tiga koma tiga mikrocoulomb. Lebih dari itu, muatan bocor ke udara sebagai percikan.",
        "hl": [
          "tiga koma tiga mikrocoulomb"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "spread",
    "chapter": "14",
    "title": "Medan dari muatan tersebar",
    "mood": "resolve",
    "part": 2,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Bagaimana bila muatan tersebar tanpa simetri yang cukup untuk hukum Gauss? Kita kembali ke cara dasar: potong muatan menjadi bagian-bagian kecil.",
        "hl": [
          "bagian-bagian kecil"
        ],
        "pause": 0.7
      },
      {
        "text": "Setiap bagian dq diperlakukan sebagai muatan titik. Medannya dijumlahkan sebagai vektor, dan bila bagiannya sangat kecil, penjumlahan itu menjadi integral.",
        "hl": [
          "menjadi integral"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada sumbu cincin, setiap bagian punya pasangan di seberangnya. Komponen tegak lurus sumbu saling meniadakan, sehingga yang tersisa hanya komponen sepanjang sumbu.",
        "hl": [
          "saling meniadakan"
        ],
        "pause": 0.7
      },
      {
        "text": "Cincin berjari-jari lima sentimeter bermuatan sepuluh nanocoulomb. Lima sentimeter dari pusatnya, medannya sekitar dua belas ribu tujuh ratus newton per coulomb.",
        "hl": [
          "dua belas ribu tujuh ratus"
        ],
        "pause": 0.7
      },
      {
        "text": "Di pusat cincin, medannya nol karena semua komponen saling meniadakan. Jauh sekali, cincin tampak seperti titik. Di antaranya ada puncak, sekitar tiga koma lima sentimeter dari pusat.",
        "hl": [
          "ada puncak"
        ],
        "pause": 1.0
      },
      {
        "text": "Cakram tersusun dari cincin-cincin sepusat. Makin lebar cakramnya, makin dekat medannya ke medan bidang luas, sigma per dua epsilon nol, yang tadi kita peroleh dengan hukum Gauss.",
        "hl": [
          "cincin-cincin sepusat"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "potenergy",
    "chapter": "15",
    "title": "Energi potensial listrik",
    "mood": "wonder",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Gaya dan medan adalah vektor, dan menjumlahkan vektor sering merepotkan. Fisika punya jalan pintas yang lebih ringan: energi.",
        "hl": [
          "jalan pintas"
        ],
        "pause": 0.7
      },
      {
        "text": "Dekatkan dua muatan positif perlahan-lahan. Apakah usaha yang kita keluarkan bergantung pada lintasannya?",
        "hl": [
          "lintasannya"
        ],
        "pause": 0.7
      },
      {
        "text": "Saat mendaki bukit, usaha melawan gravitasi hanya bergantung pada ketinggian awal dan akhir.",
        "hl": [
          "ketinggian awal dan akhir"
        ],
        "pause": 0.7
      },
      {
        "text": "Gaya listrik statis juga konservatif. Usaha medan sama dengan berkurangnya energi potensial, apa pun lintasannya.",
        "hl": [
          "konservatif"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk dua muatan titik di vakum, kalikan tetapan Coulomb dengan kedua muatan beserta tandanya, lalu bagi dengan jaraknya.",
        "hl": [
          "beserta tandanya"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk lima nanocoulomb dan dua mikrocoulomb pada jarak tiga puluh sentimeter, hasilnya sekitar tiga persepuluh milijoule.",
        "hl": [
          "tiga persepuluh milijoule"
        ],
        "pause": 1.0
      },
      {
        "text": "Mendekatkan muatan sejenis memerlukan energi, sedangkan mendekatkan muatan berlainan tanda melepaskan energi.",
        "hl": [
          "melepaskan energi"
        ],
        "pause": 0.7
      },
      {
        "text": "Inilah bahasa yang dipakai kimia. Ikatan terbentuk karena energi turun saat muatan berlawanan mendekat, dan memutus ikatan berarti mendaki kembali kurva itu.",
        "hl": [
          "mendaki kembali"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "potential",
    "chapter": "16",
    "title": "Potensial listrik",
    "mood": "build",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Energi potensial bergantung pada dua muatan sekaligus. Kita ingin besaran yang hanya milik sumbernya, seperti medan. Caranya: ganti muatan uji dan lihat apa yang tetap.",
        "hl": [
          "ganti muatan uji"
        ],
        "pause": 0.7
      },
      {
        "text": "Bagi energi potensial dengan muatan uji beserta tandanya. Hasilnya potensial listrik, dalam volt, yaitu joule per coulomb.",
        "hl": [
          "joule per coulomb"
        ],
        "pause": 0.7
      },
      {
        "text": "Bayangkan potensial sebagai ketinggian. Muatan positif cenderung mengalir dari potensial tinggi ke rendah, seperti air turun dari bukit. Beda potensial itulah yang kita sebut tegangan.",
        "hl": [
          "sebagai ketinggian"
        ],
        "pause": 0.7
      },
      {
        "text": "Kalikan tetapan Coulomb dengan lima nanocoulomb lalu bagi dengan nol koma tiga meter. Hasilnya sekitar seratus lima puluh volt.",
        "hl": [
          "seratus lima puluh volt"
        ],
        "pause": 0.7
      },
      {
        "text": "Usaha untuk membawa muatan tadi perlahan dari jauh adalah dua mikrocoulomb kali seratus lima puluh volt, sekitar tiga persepuluh milijoule.",
        "hl": [
          "membawa muatan"
        ],
        "pause": 0.7
      },
      {
        "text": "Kini ada sumber positif dua nanocoulomb pada jarak tiga puluh sentimeter dan negatif tiga nanocoulomb pada jarak empat puluh sentimeter.",
        "hl": [
          "negatif tiga nanocoulomb"
        ],
        "pause": 0.7
      },
      {
        "text": "Karena potensial skalar, kita jumlahkan kedua kontribusi dengan tandanya dan mendapat sekitar minus tujuh koma lima volt.",
        "hl": [
          "jumlahkan kedua kontribusi"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "ev",
    "chapter": "17",
    "title": "Elektronvolt",
    "mood": "build",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Untuk atom dan molekul, ada satuan energi yang lebih praktis. Percepat satu muatan elementer melalui beda potensial satu volt. Energinya bertambah satu elektronvolt.",
        "hl": [
          "satu elektronvolt"
        ],
        "pause": 0.7
      },
      {
        "text": "Nilainya satu koma enam nol dua kali sepuluh pangkat minus sembilan belas joule. Joule terlalu besar untuk satu atom, sedangkan elektronvolt pas dengan skala energi ikatan dan ionisasi.",
        "hl": [
          "pas dengan skala"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam hidrogen, pada jarak nol koma nol lima dua sembilan nanometer, energi potensial elektron sekitar minus dua puluh tujuh koma dua elektronvolt.",
        "hl": [
          "energi potensial elektron"
        ],
        "pause": 0.7
      },
      {
        "text": "Energi kinetiknya setengah besar energi potensialnya. Totalnya sekitar minus tiga belas koma enam elektronvolt, jadi elektron terikat.",
        "hl": [
          "elektron terikat"
        ],
        "pause": 1.0
      },
      {
        "text": "Dari diam, elektron dan proton yang masing-masing dipercepat lewat seribu volt memperoleh seribu elektronvolt. Proton lebih lambat karena massanya lebih besar.",
        "hl": [
          "seribu elektronvolt"
        ],
        "pause": 0.7
      },
      {
        "text": "Partikel alfa berenergi lima megaelektronvolt mendekati inti emas tepat dari depan. Di titik balik, energi kinetik awal seluruhnya menjadi energi potensial.",
        "hl": [
          "titik balik"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari kekekalan energi, jarak terdekatnya sekitar empat puluh enam femtometer dari pusat inti.",
        "hl": [
          "empat puluh enam femtometer"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "gradient",
    "chapter": "18",
    "title": "Medan dan potensial",
    "mood": "build",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Medan dan potensial adalah dua wajah dari satu hal. Bayangkan peta kontur gunung: garis-garis yang menghubungkan titik setinggi.",
        "hl": [
          "peta kontur"
        ],
        "pause": 0.7
      },
      {
        "text": "Medan selalu menunjuk ke arah potensial turun paling curam, seperti air yang memilih jalan tercuram menuruni lereng. Makin rapat konturnya, makin kuat medannya.",
        "hl": [
          "turun paling curam"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk medan seragam, minus perubahan potensial dibagi perpindahan memberi komponen medan sepanjang sumbu ukur.",
        "hl": [
          "minus perubahan potensial"
        ],
        "pause": 0.7
      },
      {
        "text": "Sepanjang permukaan ekuipotensial, potensial tetap. Karena itu komponen medan sepanjang permukaan nol dan garis medan memotongnya tegak lurus.",
        "hl": [
          "tegak lurus"
        ],
        "pause": 0.7
      },
      {
        "text": "Antarpelat, dua belas volt dibagi tiga milimeter memberi sekitar empat ribu volt per meter.",
        "hl": [
          "empat ribu volt per meter"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada membran, tujuh puluh milivolt dalam tujuh nanometer memberi sekitar sepuluh juta volt per meter.",
        "hl": [
          "sepuluh juta volt per meter"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada jarak nol koma dua tiga enam nanometer, energi Coulomb pasangan ion natrium dan klorida dalam gas sekitar minus enam koma satu elektronvolt.",
        "hl": [
          "energi Coulomb"
        ],
        "pause": 0.7
      },
      {
        "text": "Transfer elektron memerlukan satu koma lima tiga elektronvolt. Tarikan ion menurunkan energi sehingga pembentukan pasangan melepas sekitar empat koma lima tujuh elektronvolt.",
        "hl": [
          "pembentukan pasangan melepas"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "capacitor",
    "chapter": "19",
    "title": "Kapasitor",
    "mood": "build",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Kapasitor adalah alat penyimpan muatan dan energi: dua penghantar yang dipisah isolator. Hubungkan dua pelat ke baterai. Elektron berpindah lewat kabel, memberi pelat muatan sama besar dan berlawanan tanda.",
        "hl": [
          "berlawanan tanda"
        ],
        "pause": 0.7
      },
      {
        "text": "Kapasitansi adalah besar muatan satu pelat dibagi tegangan antarpelat. Satu farad berarti satu coulomb per volt.",
        "hl": [
          "muatan satu pelat"
        ],
        "pause": 0.7
      },
      {
        "text": "Kapasitansi hanya bergantung pada bentuk dan ukuran, bukan pada muatannya. Untuk pelat sejajar, C sama dengan epsilon nol kali luas pelat dibagi lebar celah.",
        "hl": [
          "bentuk dan ukuran"
        ],
        "pause": 0.7
      },
      {
        "text": "Pelat yang lebih luas menampung lebih banyak muatan pada tegangan yang sama. Celah yang lebih sempit membuat muatan berlawanan saling menarik lebih kuat, sehingga lebih banyak muatan bisa dikumpulkan.",
        "hl": [
          "Celah yang lebih sempit"
        ],
        "pause": 0.7
      },
      {
        "text": "Luas seratus sentimeter persegi dan celah satu milimeter memberi sekitar delapan puluh sembilan pikofarad. Pada dua belas volt muatannya sekitar satu koma satu nanocoulomb.",
        "hl": [
          "delapan puluh sembilan pikofarad"
        ],
        "pause": 0.7
      },
      {
        "text": "Membran sel juga memisahkan dua penghantar, yakni larutan di kedua sisinya. Gunakan permitivitas lemak dan tebal membran tiga nanometer.",
        "hl": [
          "larutan di kedua sisinya"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada tujuh puluh milivolt, muatan tiap sisi setara sekitar empat koma sembilan juta ion bermuatan tunggal, sebagian kecil ion kalium sel.",
        "hl": [
          "sebagian kecil ion kalium"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "capenergy",
    "chapter": "20",
    "title": "Energi kapasitor dan gabungannya",
    "mood": "tension",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Di mana energi kapasitor tersimpan, dan berapa besarnya? Isi kapasitor perlahan. Muatan berikutnya melewati beda potensial yang lebih besar.",
        "hl": [
          "beda potensial yang lebih besar"
        ],
        "pause": 0.7
      },
      {
        "text": "Saat kapasitansi tetap, rata-ratanya setengah tegangan akhir. Energi dalam medan ialah setengah kapasitansi kali tegangan akhir kuadrat.",
        "hl": [
          "setengah tegangan akhir"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada lima ribu volt, kapasitor defibrilator tujuh puluh mikrofarad menyimpan delapan ratus tujuh puluh lima joule.",
        "hl": [
          "delapan ratus tujuh puluh lima joule"
        ],
        "pause": 0.7
      },
      {
        "text": "Bagi dengan waktu pelepasan lima milidetik. Daya rata-ratanya sekitar seratus delapan puluh kilowatt.",
        "hl": [
          "waktu pelepasan"
        ],
        "pause": 1.0
      },
      {
        "text": "Pada tegangan sama, muatan cabang paralel dijumlahkan. Dua dan empat mikrofarad memberi kapasitansi total enam mikrofarad.",
        "hl": [
          "tegangan sama"
        ],
        "pause": 0.7
      },
      {
        "text": "Pasang gabungan itu seri dengan tiga mikrofarad. Jumlahkan kebalikan kapasitansi lalu balik hasilnya, yakni dua mikrofarad.",
        "hl": [
          "kebalikan kapasitansi"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam seri, besar muatan sama, sehingga tiga mikrofarad mendapat delapan volt dan enam mikrofarad mendapat empat volt.",
        "hl": [
          "besar muatan sama"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "dielectric",
    "chapter": "21",
    "title": "Dielektrik",
    "mood": "bright",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Hampir semua kapasitor nyata tidak berisi udara. Celahnya diisi isolator yang disebut dielektrik, dan kapasitansinya melonjak. Mengapa?",
        "hl": [
          "dielektrik"
        ],
        "pause": 0.7
      },
      {
        "text": "Medan di antara pelat memutar molekul polar hingga dipolnya cenderung searah medan.",
        "hl": [
          "dipolnya"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada molekul tak polar, awan elektron bergeser terhadap inti. Muatan terikat di permukaan bahan menghasilkan medan yang melawan medan pelat.",
        "hl": [
          "Muatan terikat"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada muatan pelat tetap dan celah terisi penuh, medan serta tegangan turun dengan faktor kapa, permitivitas relatif bahan. Karena C sama dengan Q per V, kapasitansinya naik kapa kali.",
        "hl": [
          "muatan pelat tetap"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada mika, kalikan delapan puluh sembilan pikofarad dengan lima koma empat. Hasilnya sekitar empat ratus delapan puluh pikofarad.",
        "hl": [
          "lima koma empat"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada tegangan tetap dua belas volt, baterai memasok muatan tambahan. Muatan dan energi menjadi lima koma empat kali semula.",
        "hl": [
          "muatan tambahan"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada superkapasitor, lapisan ion berjarak sekitar setengah nanometer dari elektrode. Dengan kapa sekitar sepuluh, tiap meter persegi memberi sekitar nol koma satu delapan farad.",
        "hl": [
          "lapisan ion"
        ],
        "pause": 0.7
      },
      {
        "text": "Dengan luas seribu meter persegi per gram karbon aktif, kapasitansinya sekitar seratus delapan puluh farad per gram.",
        "hl": [
          "seratus delapan puluh farad per gram"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "solvent",
    "chapter": "22",
    "title": "Coulomb di dalam pelarut",
    "mood": "resolve",
    "part": 3,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Kini rendam dua ion dalam air. Oksigen menghadap ion positif dan ujung hidrogen menghadap ion negatif, membentuk selubung hidrasi.",
        "hl": [
          "selubung hidrasi"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam model medium seragam, bagi gaya dan energi Coulomb di vakum dengan permitivitas relatif air, sekitar tujuh puluh delapan koma lima.",
        "hl": [
          "medium seragam"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk ion natrium dan klorida berjarak nol koma dua delapan dua nanometer, pemisahan di ruang hampa perlu sekitar lima koma satu elektronvolt.",
        "hl": [
          "pemisahan di ruang hampa"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam air, energinya sekitar nol koma nol enam lima elektronvolt. Biayanya turun dari sekitar dua ratus menjadi dua setengah kali energi termal.",
        "hl": [
          "dua setengah kali"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada jarak Bjerrum, besar energi Coulomb dua ion bermuatan tunggal sama dengan energi termal.",
        "hl": [
          "jarak Bjerrum"
        ],
        "pause": 0.7
      },
      {
        "text": "Hasilnya sekitar lima puluh enam nanometer di ruang hampa, nol koma tujuh satu nanometer di air, dan dua koma tiga nanometer di etanol.",
        "hl": [
          "nol koma tujuh satu nanometer"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam air, tarikan baru mengalahkan gerak termal pada jarak pendek, sehingga ion lebih mudah terpisah dan tersebar.",
        "hl": [
          "terpisah dan tersebar"
        ],
        "pause": 0.7
      },
      {
        "text": "Itulah jawaban teka-teki garam yang larut dalam air: bukan reaksi kimia, melainkan satu bilangan, tetapan dielektrik air yang besar.",
        "hl": [
          "tetapan dielektrik air"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "polar",
    "chapter": "23",
    "title": "Ikatan polar dan momen dipol",
    "mood": "wonder",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Semua alat sudah terkumpul: Coulomb, medan, potensial, dan energi. Sekarang kita pakai untuk menjawab pertanyaan kimia.",
        "hl": [
          "pertanyaan kimia"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam ikatan antara dua atom yang berbeda, elektron lebih tertarik ke atom yang lebih elektronegatif. Atom itu mendapat muatan parsial negatif, pasangannya muatan parsial positif.",
        "hl": [
          "muatan parsial"
        ],
        "pause": 0.7
      },
      {
        "text": "Momen dipolnya delta kali e kali panjang ikatan. Jadi dari momen dipol yang terukur, kita bisa menghitung seberapa besar muatan yang benar-benar bergeser.",
        "hl": [
          "benar-benar bergeser"
        ],
        "pause": 0.7
      },
      {
        "text": "Hidrogen klorida bermomen dipol satu koma nol delapan debye, dengan panjang ikatan seratus dua puluh tujuh pikometer. Hasilnya delta sekitar nol koma satu delapan.",
        "hl": [
          "nol koma satu delapan"
        ],
        "pause": 0.7
      },
      {
        "text": "Artinya ikatan H Cl hanya delapan belas persen ionik. Ia kovalen polar. Untuk natrium klorida dalam fase gas, hitungan yang sama memberi sekitar delapan puluh persen.",
        "hl": [
          "delapan belas persen"
        ],
        "pause": 1.0,
        "tts": "Artinya ikatan ha se el hanya delapan belas persen ionik. Ia kovalen polar. Untuk natrium klorida dalam fase gas, hitungan yang sama memberi sekitar delapan puluh persen."
      },
      {
        "text": "Momen dipol adalah vektor. Pada air, dua dipol O H masing-masing satu koma lima satu debye membentuk sudut seratus empat koma lima derajat.",
        "hl": [
          "adalah vektor"
        ],
        "pause": 0.7,
        "tts": "Momen dipol adalah vektor. Pada air, dua dipol o ha masing-masing satu koma lima satu debye membentuk sudut seratus empat koma lima derajat."
      },
      {
        "text": "Komponen mendatarnya saling meniadakan, komponen sepanjang sumbu menjumlah. Hasilnya satu koma delapan lima debye, persis nilai terukur.",
        "hl": [
          "satu koma delapan lima debye"
        ],
        "pause": 0.7
      },
      {
        "text": "Seandainya air lurus, kedua dipol saling hapus dan air tidak polar. Air akan menjadi gas pada suhu kamar dan tidak bisa melarutkan garam. Bentuk bengkok itulah rahasia air.",
        "hl": [
          "Bentuk bengkok"
        ],
        "pause": 1.0
      },
      {
        "text": "Karbon dioksida yang lurus dan karbon tetraklorida yang tetrahedral juga bermomen dipol nol, walaupun ikatannya polar.",
        "hl": [
          "bermomen dipol nol"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "lattice",
    "chapter": "24",
    "title": "Energi kisi kristal ion",
    "mood": "build",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Dalam kristal garam, tiap ion tidak hanya merasakan satu tetangga. Ia ditarik enam tetangga terdekat yang berlawanan tanda, ditolak dua belas tetangga berikutnya yang sejenis, dan seterusnya.",
        "hl": [
          "enam tetangga terdekat"
        ],
        "pause": 0.7
      },
      {
        "text": "Deret tarik dan tolak itu dirangkum dalam satu bilangan, tetapan Madelung. Untuk susunan natrium klorida nilainya satu koma tujuh empat delapan.",
        "hl": [
          "tetapan Madelung"
        ],
        "pause": 0.7
      },
      {
        "text": "Jarak tetangga terdekat nol koma dua delapan dua nanometer. Energi Coulomb tiap pasangan ion sekitar minus delapan koma sembilan elektronvolt, atau minus delapan ratus enam puluh satu kilojoule per mol.",
        "hl": [
          "delapan ratus enam puluh satu"
        ],
        "pause": 0.7
      },
      {
        "text": "Ion yang terlalu dekat juga saling menolak karena awan elektronnya bertumpang tindih. Tolakan ini mengurangi energi ikat sekitar seperdelapan, sehingga taksiran kita sekitar tujuh ratus lima puluh empat kilojoule per mol.",
        "hl": [
          "seperdelapan"
        ],
        "pause": 0.7
      },
      {
        "text": "Nilai terukur tujuh ratus delapan puluh tujuh. Model muatan titik yang sederhana meleset hanya empat persen.",
        "hl": [
          "empat persen"
        ],
        "pause": 1.0
      },
      {
        "text": "Rumus ini juga menjelaskan mengapa magnesium oksida, dengan muatan dua kali lipat dan jarak lebih pendek, punya energi kisi sekitar lima kali natrium klorida dan baru meleleh di atas dua ribu delapan ratus derajat.",
        "hl": [
          "lima kali"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "intermol",
    "chapter": "25",
    "title": "Gaya antarmolekul",
    "mood": "build",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Molekul netral pun saling tarik, dan semua tarikan itu berasal dari muatan dan dipol. Makin netral pasangannya, makin cepat tarikannya melemah dengan jarak.",
        "hl": [
          "makin cepat"
        ],
        "pause": 0.7
      },
      {
        "text": "Ion natrium dalam air dikelilingi molekul air yang menghadapkan ujung oksigennya ke ion, pada jarak sekitar nol koma dua empat nanometer.",
        "hl": [
          "ujung oksigennya"
        ],
        "pause": 0.7
      },
      {
        "text": "Energi ion dan satu dipol air adalah minus k kali e kali p per r kuadrat, sekitar minus sembilan puluh tiga kilojoule per mol, tiga puluh tujuh kali energi termal.",
        "hl": [
          "tiga puluh tujuh kali"
        ],
        "pause": 0.7
      },
      {
        "text": "Energi hidrasi inilah yang membayar energi kisi ketika garam larut: ion meninggalkan kristal, tetapi langsung dipeluk molekul air.",
        "hl": [
          "membayar energi kisi"
        ],
        "pause": 1.0
      },
      {
        "text": "Dua molekul air segaris, kepala bertemu ekor, berjarak nol koma dua delapan nanometer. Energi dua dipolnya minus dua k p kuadrat per r pangkat tiga, sekitar minus sembilan belas kilojoule per mol.",
        "hl": [
          "kepala bertemu ekor"
        ],
        "pause": 0.7
      },
      {
        "text": "Nilai terukur ikatan hidrogen dalam air sekitar dua puluh kilojoule per mol. Jadi ikatan hidrogen sebagian besar adalah tarikan listrik biasa.",
        "hl": [
          "tarikan listrik biasa"
        ],
        "pause": 0.7
      },
      {
        "text": "Besarnya sekitar delapan kali energi termal: cukup kuat untuk membuat air cair, tetapi cukup lemah untuk terus putus dan tersambung kembali.",
        "hl": [
          "putus dan tersambung kembali"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "debye",
    "chapter": "26",
    "title": "Awan ion dan perisai",
    "mood": "tension",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Di dalam larutan elektrolit, ada pengaruh kedua selain pelarut: ion-ion lain.",
        "hl": [
          "ion-ion lain"
        ],
        "pause": 0.7
      },
      {
        "text": "Di sekitar ion positif, ion negatif sedikit lebih sering dijumpai. Rata-rata waktu, tiap ion dikelilingi awan ion bermuatan lawan yang sama besar.",
        "hl": [
          "awan ion"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari jauh, ion dan awannya tampak netral. Potensialnya tidak lagi turun sebagai satu per r, tetapi terpotong cepat di luar jarak yang disebut panjang Debye.",
        "hl": [
          "panjang Debye"
        ],
        "pause": 0.7
      },
      {
        "text": "Panjang Debye ditentukan oleh kekuatan ion, setengah jumlah konsentrasi kali kuadrat muatan tiap ion. Ion bermuatan dua menyumbang empat kali lebih banyak.",
        "hl": [
          "kekuatan ion"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk natrium klorida nol koma nol satu molar, kekuatan ionnya nol koma nol satu dan panjang Debye-nya tiga nanometer. Magnesium sulfat pada konsentrasi sama memperisai dua kali lebih rapat, satu koma lima nanometer.",
        "hl": [
          "dua kali lebih rapat"
        ],
        "pause": 0.7
      },
      {
        "text": "Di cairan tubuh, sekitar nol koma satu lima molar, panjang Debye hanya nol koma tujuh sembilan nanometer. Muatan pada protein hanya saling merasakan bila hampir bersentuhan.",
        "hl": [
          "hampir bersentuhan"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "activity",
    "chapter": "27",
    "title": "Koefisien aktivitas",
    "mood": "resolve",
    "part": 4,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Karena dipeluk awan bermuatan lawan, ion dalam larutan berperilaku seakan-akan konsentrasinya lebih kecil. Konsentrasi efektif ini disebut aktivitas, gamma kali c.",
        "hl": [
          "aktivitas"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk larutan encer, hukum pembatas Debye Hückel memberi: log gamma sama dengan minus nol koma lima nol sembilan kali hasil kali muatan kali akar kekuatan ion.",
        "hl": [
          "hukum pembatas"
        ],
        "pause": 0.7,
        "tts": "Untuk larutan encer, hukum pembatas Debye Hukel memberi: log gamma sama dengan minus nol koma lima nol sembilan kali hasil kali muatan kali akar kekuatan ion."
      },
      {
        "text": "Untuk natrium klorida nol koma nol satu molar, gamma sekitar nol koma delapan sembilan. Nilai terukurnya nol koma sembilan nol. Bahkan di larutan seencer ini, ion sebelas persen kurang aktif.",
        "hl": [
          "sebelas persen"
        ],
        "pause": 0.7
      },
      {
        "text": "Akibatnya mengejutkan. Kelarutan perak klorida naik sekitar dua belas persen bila air mengandung kalium nitrat nol koma nol satu molar, garam yang sama sekali tidak bereaksi dengannya.",
        "hl": [
          "dua belas persen"
        ],
        "pause": 0.7
      },
      {
        "text": "Inilah efek garam. Awan ion dari garam asing memperisai ion perak dan klorida satu sama lain, sehingga keduanya lebih betah di larutan.",
        "hl": [
          "efek garam"
        ],
        "pause": 1.0
      },
      {
        "text": "Jadi hampir seluruh kimia larutan, dari kelarutan sampai kesetimbangan, adalah hukum Coulomb yang dilemahkan pelarut dan diperisai ion-ion tetangga.",
        "hl": [
          "hukum Coulomb"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "current",
    "chapter": "28",
    "title": "Arus listrik",
    "mood": "wonder",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sejauh ini muatan kita diam. Begitu muatan dibiarkan mengalir, lahirlah arus listrik, dan dari sanalah lampu, baterai, dan elektrolisis bekerja.",
        "hl": [
          "arus listrik"
        ],
        "pause": 0.7
      },
      {
        "text": "Arus adalah banyaknya muatan yang melewati suatu penampang tiap detik. Satuannya ampere: satu coulomb per detik.",
        "hl": [
          "satu coulomb per detik"
        ],
        "pause": 0.7
      },
      {
        "text": "Arus satu ampere berarti sekitar enam miliar miliar elektron melewati penampang setiap detik. Tetapi itu baru sepersepuluh ribu mol: perlu dua puluh tujuh jam untuk mengalirkan satu mol elektron.",
        "hl": [
          "dua puluh tujuh jam"
        ],
        "pause": 0.7
      },
      {
        "text": "Menurut perjanjian, arah arus adalah arah gerak muatan positif. Di dalam logam, pembawanya elektron yang negatif, jadi elektron bergerak berlawanan dengan arah arus.",
        "hl": [
          "berlawanan dengan arah arus"
        ],
        "pause": 1.0
      },
      {
        "text": "Di dalam larutan, ion positif bergerak searah arus dan ion negatif berlawanan. Karena tanda muatannya juga berlawanan, keduanya menyumbang arus ke arah yang sama.",
        "hl": [
          "keduanya menyumbang arus"
        ],
        "pause": 0.7
      },
      {
        "text": "Kapasitas baterai ponsel tiga ribu miliampere jam adalah muatan sepuluh ribu delapan puluh coulomb, sekitar nol koma satu satu mol elektron. Baterai adalah reaktor kimia yang hasilnya dihitung dalam coulomb.",
        "hl": [
          "reaktor kimia"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "drift",
    "chapter": "29",
    "title": "Kelajuan hanyut",
    "mood": "tension",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Seberapa cepat elektron bergerak di dalam kawat? Arus sama dengan n kali q kali kelajuan hanyut kali luas penampang.",
        "hl": [
          "kelajuan hanyut"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk kawat tembaga satu milimeter persegi berarus satu ampere, kelajuan hanyutnya hanya sekitar tujuh kali sepuluh pangkat minus lima meter per detik, kurang dari sepersepuluh milimeter per detik.",
        "hl": [
          "sepersepuluh milimeter per detik"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk menempuh satu meter kawat, elektron perlu hampir empat jam. Lebih lambat daripada siput.",
        "hl": [
          "hampir empat jam"
        ],
        "pause": 0.7
      },
      {
        "text": "Lalu mengapa lampu menyala seketika saat saklar ditekan? Karena kawat sudah penuh elektron. Begitu medan terpasang, semua elektron di sepanjang kawat mulai hanyut bersamaan, seperti air di pipa yang sudah penuh.",
        "hl": [
          "sudah penuh"
        ],
        "pause": 0.7
      },
      {
        "text": "Sebenarnya elektron bergerak acak dengan sangat cepat, sekitar sejuta meter per detik. Medan hanya menambahkan hanyutan kecil di atas gerak acak itu.",
        "hl": [
          "hanyutan kecil"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "ohm",
    "chapter": "30",
    "title": "Hukum Ohm",
    "mood": "build",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Arus mengalir karena ada beda potensial. Perbandingan tegangan terhadap arus disebut hambatan, R sama dengan V per I, dalam ohm.",
        "hl": [
          "hambatan"
        ],
        "pause": 0.7
      },
      {
        "text": "Ohm menemukan bahwa pada logam bersuhu tetap, hambatan tidak bergantung pada tegangan. Arus berbanding lurus dengan tegangan. Itulah hukum Ohm.",
        "hl": [
          "hukum Ohm"
        ],
        "pause": 0.7
      },
      {
        "text": "Contohnya, tegangan dua belas volt pada hambatan empat ohm menghasilkan arus tiga ampere.",
        "hl": [
          "tiga ampere"
        ],
        "pause": 0.7
      },
      {
        "text": "Hukum Ohm bukan hukum alam yang mendasar, melainkan sifat bahan tertentu. Lampu pijar, dioda, dan larutan elektrolit pada tegangan rendah tidak mematuhinya.",
        "hl": [
          "sifat bahan tertentu"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "resistivity",
    "chapter": "31",
    "title": "Hambat jenis dan suhu",
    "mood": "build",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Hambatan kawat bergantung pada bahan dan bentuknya: R sama dengan rho kali panjang dibagi luas penampang. Rho adalah hambat jenis, sidik jari bahan.",
        "hl": [
          "hambat jenis"
        ],
        "pause": 0.7
      },
      {
        "text": "Kawat tembaga sepuluh meter dengan penampang satu milimeter persegi berhambatan sekitar nol koma satu tujuh ohm. Pada arus sepuluh ampere, tegangannya turun satu koma tujuh volt.",
        "hl": [
          "nol koma satu tujuh ohm"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila kawat ditarik sehingga panjangnya dua kali, penampangnya menjadi setengah karena volumenya tetap. Hambatannya menjadi empat kali.",
        "hl": [
          "empat kali"
        ],
        "pause": 0.7
      },
      {
        "text": "Hambatan logam naik bila suhu naik. Termometer platina memanfaatkannya: seratus ohm pada nol derajat, seratus tiga puluh delapan koma lima ohm dalam penangas, berarti suhunya sekitar sembilan puluh delapan derajat Celsius.",
        "hl": [
          "Termometer platina"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "microR",
    "chapter": "32",
    "title": "Gambaran mikroskopik hambatan",
    "mood": "wonder",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mengapa ada hambatan? Di antara dua tumbukan, elektron dipercepat medan. Tumbukan mengacak arahnya kembali, sehingga ia tidak pernah melaju terlalu jauh.",
        "hl": [
          "Tumbukan mengacak"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari hambat jenis tembaga, waktu rata-rata antartumbukan sekitar dua koma lima kali sepuluh pangkat minus empat belas detik.",
        "hl": [
          "waktu rata-rata antartumbukan"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam waktu itu elektron menempuh tiga puluh sembilan nanometer, melewati sekitar seratus lima puluh atom tanpa menabrak.",
        "hl": [
          "seratus lima puluh atom"
        ],
        "pause": 0.7
      },
      {
        "text": "Menurut fisika klasik itu mustahil. Jawabannya kuantum: elektron adalah gelombang, dan gelombang merambat tanpa terhambur melalui kisi yang teratur sempurna. Yang menghamburkannya hanya ketidakteraturan, seperti getaran kisi dan pengotor.",
        "hl": [
          "elektron adalah gelombang"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "power",
    "chapter": "33",
    "title": "Energi dan daya listrik",
    "mood": "bright",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Muatan Q yang turun melalui beda potensial V melepaskan energi Q kali V. Tiap detik, energinya I kali V. Itulah daya listrik, dalam watt.",
        "hl": [
          "daya listrik"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk hambatan, daya juga bisa ditulis I kuadrat R atau V kuadrat per R. Energinya berubah menjadi kalor di dalam hambatan.",
        "hl": [
          "I kuadrat R"
        ],
        "pause": 0.7
      },
      {
        "text": "Lampu enam puluh watt pada dua ratus dua puluh volt dialiri arus nol koma dua tujuh ampere, dengan hambatan sekitar delapan ratus tujuh ohm saat menyala.",
        "hl": [
          "delapan ratus tujuh ohm"
        ],
        "pause": 0.7
      },
      {
        "text": "Mengapa listrik dikirim dengan tegangan tinggi? Daya seratus kilowatt melalui kabel dua ohm pada dua ratus dua puluh volt membutuhkan arus empat ratus lima puluh lima ampere. Kalor yang hilang di kabel empat ratus tiga belas kilowatt, lebih besar daripada daya yang dikirim.",
        "hl": [
          "tegangan tinggi"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada dua puluh kilovolt, arusnya hanya lima ampere dan kalor yang hilang tinggal lima puluh watt. Rugi sebanding dengan kuadrat arus, maka tegangan dinaikkan agar arus kecil.",
        "hl": [
          "kuadrat arus"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "body",
    "chapter": "34",
    "title": "Listrik dan tubuh",
    "mood": "tension",
    "part": 5,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Yang berbahaya bagi tubuh adalah arusnya, bukan tegangannya. Arus puluhan miliampere yang melintasi dada sudah dapat mengacaukan irama jantung.",
        "hl": [
          "arusnya, bukan tegangannya"
        ],
        "pause": 0.7
      },
      {
        "text": "Hambatan tubuh antara kedua tangan sekitar seratus kiloohm bila kulit kering. Menyentuh dua ratus dua puluh volt menghasilkan sekitar dua miliampere, terasa menyengat.",
        "hl": [
          "kulit kering"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila kulit basah, hambatannya turun menjadi sekitar seribu lima ratus ohm, dan arusnya melonjak menjadi seratus lima puluh miliampere. Itulah sebabnya alat listrik tidak boleh disentuh dengan tangan basah.",
        "hl": [
          "tangan basah"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "emf",
    "chapter": "35",
    "title": "Ggl dan hambatan dalam",
    "mood": "build",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Arus tidak bisa terus mengalir sendiri. Muatan yang sudah turun potensial harus diangkat kembali, seperti pompa yang menaikkan air ke menara. Pompa listrik itu disebut sumber ggl.",
        "hl": [
          "sumber ggl"
        ],
        "pause": 0.7
      },
      {
        "text": "Ggl, epsilon, adalah energi yang diberikan sumber untuk setiap coulomb muatan yang melewatinya. Pada baterai, energinya berasal dari reaksi kimia.",
        "hl": [
          "setiap coulomb"
        ],
        "pause": 0.7
      },
      {
        "text": "Baterai nyata punya hambatan dalam r. Saat arus mengalir, sebagian tegangan hilang di dalam baterai sendiri. Tegangan jepitnya epsilon dikurangi I kali r.",
        "hl": [
          "hambatan dalam"
        ],
        "pause": 0.7
      },
      {
        "text": "Baterai satu setengah volt berhambatan dalam setengah ohm menyalakan lampu dua setengah ohm. Arusnya nol koma lima ampere, dan lampu hanya mendapat satu koma dua lima volt.",
        "hl": [
          "satu koma dua lima volt"
        ],
        "pause": 0.7
      },
      {
        "text": "Seperenam ggl hilang menjadi kalor di dalam baterai. Baterai tua terasa lemah terutama karena hambatan dalamnya membesar, bukan karena ggl-nya turun.",
        "hl": [
          "hambatan dalamnya membesar"
        ],
        "pause": 1.0
      },
      {
        "text": "Aki mobil bertegangan dua belas koma enam volt tanpa beban turun menjadi sepuluh koma enam volt saat motor starter menarik lima puluh ampere. Selisih dua volt itu jatuh di hambatan dalam, jadi r sama dengan dua volt dibagi lima puluh ampere, nol koma nol empat ohm.",
        "hl": [
          "nol koma nol empat ohm"
        ],
        "pause": 0.7
      },
      {
        "text": "Bila kedua kutubnya terhubung singkat, hanya hambatan dalam itu yang membatasi arus: tiga ratus lima belas ampere, cukup untuk melelehkan kunci pas. Daya terbesar ke beban, sekitar satu kilowatt, didapat saat hambatan beban sama dengan hambatan dalam.",
        "hl": [
          "terhubung singkat"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "series",
    "chapter": "36",
    "title": "Seri dan paralel",
    "mood": "build",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Hambatan bisa disusun dengan dua cara dasar. Pada susunan seri, arus melewati semua hambatan satu per satu, sehingga arusnya sama di mana-mana.",
        "hl": [
          "arusnya sama"
        ],
        "pause": 0.7
      },
      {
        "text": "Tegangannya terbagi, dan hambatan pengganti adalah jumlah semuanya. Dua, tiga, dan lima ohm pada dua puluh volt memberi arus dua ampere, dengan tegangan empat, enam, dan sepuluh volt.",
        "hl": [
          "Tegangannya terbagi"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada susunan paralel, setiap cabang mendapat tegangan yang sama, dan arusnya terbagi. Kebalikan hambatan pengganti adalah jumlah kebalikan tiap cabang.",
        "hl": [
          "tegangan yang sama"
        ],
        "pause": 0.7
      },
      {
        "text": "Enam dan dua belas ohm paralel pada dua belas volt memberi hambatan pengganti empat ohm. Cabang enam ohm dialiri dua ampere, cabang dua belas ohm satu ampere.",
        "hl": [
          "empat ohm"
        ],
        "pause": 0.7
      },
      {
        "text": "Arus lebih banyak memilih jalan yang mudah, tetapi tidak seluruhnya. Hambatan pengganti paralel selalu lebih kecil daripada cabang terkecilnya.",
        "hl": [
          "memilih jalan yang mudah"
        ],
        "pause": 0.7
      },
      {
        "text": "Rangkaian gabungan diselesaikan dari dalam ke luar. Enam dan tiga ohm yang paralel setara dua ohm. Ditambah empat ohm yang seri, totalnya enam ohm, sehingga baterai dua belas volt mengalirkan dua ampere.",
        "hl": [
          "dari dalam ke luar"
        ],
        "pause": 0.7
      },
      {
        "text": "Tegangan di bagian paralel dua ampere kali dua ohm, empat volt. Arus terbagi: nol koma enam tujuh ampere lewat enam ohm dan satu koma tiga tiga ampere lewat tiga ohm. Jumlahnya kembali dua ampere.",
        "hl": [
          "Jumlahnya kembali dua ampere"
        ],
        "pause": 0.7
      },
      {
        "text": "Itulah sebabnya lampu rumah dipasang paralel. Dua lampu enam puluh watt yang diseri pada dua ratus dua puluh volt hanya menyala lima belas watt masing-masing, redup sekali.",
        "hl": [
          "lima belas watt"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "kirchhoff",
    "chapter": "37",
    "title": "Hukum Kirchhoff",
    "mood": "tension",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Tidak semua rangkaian bisa disederhanakan menjadi seri dan paralel. Untuk itu ada dua hukum Kirchhoff, dan keduanya hanyalah hukum kekekalan.",
        "hl": [
          "hukum kekekalan"
        ],
        "pause": 0.7
      },
      {
        "text": "Hukum pertama, hukum titik cabang: arus yang masuk sama dengan arus yang keluar. Muatan tidak menumpuk dan tidak hilang.",
        "hl": [
          "titik cabang"
        ],
        "pause": 0.7
      },
      {
        "text": "Hukum kedua, hukum simpal: mengelilingi satu simpal tertutup, jumlah perubahan potensial nol. Energi per muatan kembali ke nilai semula, seperti berjalan memutar kembali ke titik awal.",
        "hl": [
          "hukum simpal"
        ],
        "pause": 0.7
      },
      {
        "text": "Contoh: baterai dua belas volt dan enam volt, dengan hambatan dua, tiga, dan empat ohm, kedua kutub positif di atas.",
        "hl": [
          "dua belas volt dan enam volt"
        ],
        "pause": 0.7
      },
      {
        "text": "Tebak arah tiap arus, tulis satu persamaan titik cabang dan dua persamaan simpal. Simpal kiri: dua belas dikurangi dua I satu dikurangi empat I tiga sama dengan nol.",
        "hl": [
          "Tebak arah"
        ],
        "pause": 0.7
      },
      {
        "text": "Dari kedua persamaan simpal, nyatakan I satu dan I dua dalam I tiga, lalu masukkan ke persamaan titik cabang. Tiga persamaan, tiga anu, satu jawaban.",
        "hl": [
          "tiga anu"
        ],
        "pause": 0.7
      },
      {
        "text": "Hasilnya: arus tengah satu koma delapan lima ampere, arus kiri dua koma tiga satu ampere, dan arus kanan minus nol koma empat enam ampere.",
        "hl": [
          "minus nol koma empat enam"
        ],
        "pause": 0.7
      },
      {
        "text": "Tanda minus bukan kesalahan. Artinya arus kanan mengalir berlawanan dengan tebakan kita, masuk ke kutub positif baterai enam volt. Baterai kecil itu sedang diisi oleh baterai besar.",
        "hl": [
          "Tanda minus bukan kesalahan"
        ],
        "pause": 1.0
      },
      {
        "text": "Neraca energinya cocok: baterai dua belas volt memberi dua puluh tujuh koma tujuh watt, baterai enam volt menyerap dua koma delapan watt, dan ketiga hambatan membuang dua puluh lima watt sebagai kalor.",
        "hl": [
          "Neraca energinya cocok"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "meters",
    "chapter": "38",
    "title": "Alat ukur listrik",
    "mood": "build",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Untuk mengukur arus, amperemeter dipasang seri, sehingga hambatannya harus sangat kecil. Untuk mengukur tegangan, voltmeter dipasang paralel, sehingga hambatannya harus sangat besar.",
        "hl": [
          "dipasang seri"
        ],
        "pause": 0.7
      },
      {
        "text": "Keduanya bisa dibuat dari satu galvanometer yang menyimpang penuh pada satu miliampere dan berhambatan lima puluh ohm. Pasang hambatan paralel nol koma nol lima ohm, dan ia menjadi amperemeter satu ampere. Pasang sembilan ribu sembilan ratus lima puluh ohm seri, dan ia menjadi voltmeter sepuluh volt.",
        "hl": [
          "satu galvanometer"
        ],
        "pause": 0.7
      },
      {
        "text": "Alat ukur selalu sedikit mengganggu. Dua hambatan seratus kiloohm pada sepuluh volt masing-masing mendapat lima volt. Voltmeter seratus kiloohm yang dipasang malah membaca tiga koma tiga tiga volt.",
        "hl": [
          "sedikit mengganggu"
        ],
        "pause": 0.7
      },
      {
        "text": "Jembatan Wheatstone mengukur hambatan dengan membandingkan. Saat jembatan seimbang dan galvanometer menunjuk nol, hambatan yang dicari sama dengan R dua kali R tiga dibagi R satu.",
        "hl": [
          "Jembatan Wheatstone"
        ],
        "pause": 0.7
      },
      {
        "text": "Potensiometer membandingkan ggl dua sel tanpa menarik arus sama sekali. Ini penting di elektrokimia, karena begitu arus mengalir, tegangan sel menyimpang dari nilai kesetimbangannya.",
        "hl": [
          "tanpa menarik arus"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "rc",
    "chapter": "39",
    "title": "Rangkaian RC",
    "mood": "wonder",
    "part": 6,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Pasang kapasitor kosong seri dengan hambatan pada baterai. Mula-mula kapasitor belum bertegangan, jadi seluruh tegangan baterai jatuh pada hambatan dan arus paling besar.",
        "hl": [
          "arus paling besar"
        ],
        "pause": 0.7
      },
      {
        "text": "Makin banyak muatan terkumpul, makin besar tegangan kapasitor yang melawan baterai, dan arus makin kecil. Kapasitor terisi cepat di awal, lalu makin lambat.",
        "hl": [
          "makin lambat"
        ],
        "pause": 0.7
      },
      {
        "text": "Kecepatannya diatur tetapan waktu, tau, sama dengan R kali C. Setelah satu tau, kapasitor sudah terisi enam puluh tiga persen. Setelah lima tau, praktis penuh.",
        "hl": [
          "enam puluh tiga persen"
        ],
        "pause": 0.7
      },
      {
        "text": "Kapasitor seratus mikrofarad melalui sepuluh kiloohm memberi tau satu detik. Setelah dua detik, tegangannya sepuluh koma empat volt dari dua belas volt, dan arusnya turun dari satu koma dua menjadi nol koma satu enam miliampere.",
        "hl": [
          "tau satu detik"
        ],
        "pause": 0.7
      },
      {
        "text": "Saat dikosongkan, tegangannya meluruh dengan tetapan waktu yang sama. Defibrilator tujuh puluh mikrofarad yang dikosongkan melalui dada berhambatan lima puluh ohm punya tau tiga koma lima milidetik, arus awal seratus ampere, dan dalam enam belas milidetik tegangannya tinggal satu persen.",
        "hl": [
          "enam belas milidetik"
        ],
        "pause": 0.7
      },
      {
        "text": "Membran sel saraf juga rangkaian RC, dengan tau sekitar sepuluh milidetik, yang menentukan seberapa cepat sinyal saraf bisa naik turun.",
        "hl": [
          "sepuluh milidetik"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "conductivity",
    "chapter": "40",
    "title": "Hantaran dalam larutan",
    "mood": "wonder",
    "part": 7,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Bagian terakhir membawa kita kembali ke laboratorium kimia. Larutan elektrolit menghantar listrik karena ion-ionnya hanyut dalam medan, kation ke satu arah, anion ke arah lain.",
        "hl": [
          "ion-ionnya hanyut"
        ],
        "pause": 0.7
      },
      {
        "text": "Ukurannya konduktivitas, kebalikan dari hambat jenis. Sel konduktivitas berisi kalium klorida nol koma nol satu molar, dengan elektrode satu sentimeter persegi berjarak satu sentimeter, berhambatan sekitar tujuh ratus delapan ohm.",
        "hl": [
          "konduktivitas"
        ],
        "pause": 0.7
      },
      {
        "text": "Supaya adil antarkonsentrasi, konduktivitas dibagi konsentrasi menjadi konduktivitas molar. Untuk asam asetat nol koma nol satu molar, nilainya hanya enam belas koma dua, padahal bila terurai sempurna seharusnya tiga ratus sembilan puluh koma tujuh.",
        "hl": [
          "konduktivitas molar"
        ],
        "pause": 0.7
      },
      {
        "text": "Hanya molekul yang terion yang menghantar. Jadi derajat ionisasinya enam belas koma dua dibagi tiga ratus sembilan puluh koma tujuh, sekitar empat persen, dan tetapan asamnya sekitar satu koma delapan kali sepuluh pangkat minus lima.",
        "hl": [
          "empat persen"
        ],
        "pause": 0.7
      },
      {
        "text": "Tidak semua ion sama lincah. Dalam natrium klorida, ion natrium membawa sekitar empat puluh persen arus. Dalam asam klorida, proton membawa delapan puluh dua persen, karena ia melompat dari molekul air ke molekul air berikutnya.",
        "hl": [
          "melompat dari molekul air"
        ],
        "pause": 0.7
      },
      {
        "text": "Dengan cara inilah Arrhenius dan Ostwald membuktikan bahwa elektrolit terurai menjadi ion, hanya dengan mengukur hambatan.",
        "hl": [
          "Arrhenius dan Ostwald"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "electrolysis",
    "chapter": "41",
    "title": "Elektrolisis dan hukum Faraday",
    "mood": "build",
    "part": 7,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Dalam elektrolisis, sumber ggl luar memaksa reaksi yang tidak spontan. Karena muatan terkuantisasi, banyaknya zat yang bereaksi sebanding dengan muatan yang dialirkan.",
        "hl": [
          "sebanding dengan muatan"
        ],
        "pause": 0.7
      },
      {
        "text": "Jumlah mol zat sama dengan muatan dibagi z kali tetapan Faraday, sembilan puluh enam ribu empat ratus delapan puluh lima coulomb per mol elektron.",
        "hl": [
          "tetapan Faraday"
        ],
        "pause": 0.7
      },
      {
        "text": "Arus dua ampere selama tiga puluh menit membawa tiga ribu enam ratus coulomb. Untuk tembaga yang menerima dua elektron, itu nol koma nol satu delapan tujuh mol, satu koma satu sembilan gram tembaga.",
        "hl": [
          "satu koma satu sembilan gram"
        ],
        "pause": 0.7
      },
      {
        "text": "Amperemeter dan stopwatch menggantikan neraca. Cara analisis ini, kulometri, termasuk yang paling teliti dalam kimia.",
        "hl": [
          "kulometri"
        ],
        "pause": 0.7
      },
      {
        "text": "Hukum yang sama menentukan harga aluminium. Satu ton aluminium membutuhkan sepuluh miliar coulomb pada sekitar empat setengah volt, kira-kira tiga belas ribu kilowatt jam. Itu sebabnya mendaur ulang kaleng menghemat hampir seluruh energinya.",
        "hl": [
          "harga aluminium"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada elektrolisis air, setiap molekul hidrogen butuh dua elektron dan setiap molekul oksigen empat. Maka volume hidrogen selalu dua kali volume oksigen, sesuai rumus H dua O.",
        "hl": [
          "dua kali volume oksigen"
        ],
        "pause": 1.0,
        "tts": "Pada elektrolisis air, setiap molekul hidrogen butuh dua elektron dan setiap molekul oksigen empat. Maka volume hidrogen selalu dua kali volume oksigen, sesuai rumus ha dua o."
      }
    ]
  },
  {
    "id": "galvanic",
    "chapter": "42",
    "title": "Sel Galvani: ggl dari reaksi kimia",
    "mood": "bright",
    "part": 7,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Sel Galvani membalik elektrolisis: reaksi spontan menghasilkan arus. Pada sel Daniell, seng teroksidasi di anode, ion tembaga tereduksi di katode, dan elektron mengalir lewat kawat luar.",
        "hl": [
          "Sel Galvani"
        ],
        "pause": 0.7
      },
      {
        "text": "Energi listrik yang dihasilkan sama dengan energi bebas reaksi: delta G sama dengan minus z F E.",
        "hl": [
          "energi bebas reaksi"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk sel Daniell, E standarnya satu koma satu nol volt, jadi delta G sekitar minus dua ratus dua belas kilojoule per mol. Satu volt per elektron setara sembilan puluh enam koma lima kilojoule per mol, empat puluh kali RT.",
        "hl": [
          "minus dua ratus dua belas"
        ],
        "pause": 0.7
      },
      {
        "text": "Itulah sebabnya tegangan sel kimia selalu sekitar satu sampai beberapa volt: besarnya ditentukan oleh energi reaksi kimia.",
        "hl": [
          "satu sampai beberapa volt"
        ],
        "pause": 0.7
      },
      {
        "text": "Tegangan juga bergantung pada konsentrasi, menurut persamaan Nernst. Setiap perubahan sepuluh kali pada hasil bagi reaksi menggeser tegangan lima puluh sembilan milivolt dibagi z. pH meter bekerja dengan prinsip ini.",
        "hl": [
          "persamaan Nernst"
        ],
        "pause": 1.0
      },
      {
        "text": "Sel hidup pun sel konsentrasi. Ion kalium di dalam sel saraf seratus empat puluh milimolar, di luar lima milimolar. Persamaan Nernst memberi sekitar minus delapan puluh sembilan milivolt, dekat dengan potensial istirahat yang terukur, sekitar minus tujuh puluh.",
        "hl": [
          "sel konsentrasi"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "semicond",
    "chapter": "43",
    "title": "Semikonduktor",
    "mood": "wonder",
    "part": 7,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mengapa tembaga menghantar sepuluh pangkat dua puluh kali lebih baik daripada kaca? Jawabannya kuantum. Ketika banyak atom bergabung, tingkat energinya melebar menjadi pita.",
        "hl": [
          "menjadi pita"
        ],
        "pause": 0.7
      },
      {
        "text": "Pada logam, pita teratasnya terisi sebagian, jadi elektron mudah bergerak. Pada isolator, ada celah lebar yang tidak bisa dilompati. Semikonduktor berada di antaranya, dengan celah sekitar satu elektronvolt.",
        "hl": [
          "celah sekitar satu elektronvolt"
        ],
        "pause": 0.7
      },
      {
        "text": "Silikon murni hanya punya sedikit elektron bebas. Tambahkan satu atom fosfor tiap sejuta atom silikon, dan elektron bebasnya bertambah lima juta kali. Ini semikonduktor tipe n. Boron menghasilkan lubang, tipe p.",
        "hl": [
          "lima juta kali"
        ],
        "pause": 0.7
      },
      {
        "text": "Sambungan tipe p dan tipe n membentuk dioda, yang hanya mengalirkan arus ke satu arah.",
        "hl": [
          "dioda"
        ],
        "pause": 0.7
      },
      {
        "text": "Arus dioda naik secara eksponen dengan tegangan. Dioda silikon dialiri empat belas miliampere pada nol koma enam volt, dan hampir tujuh ratus miliampere pada nol koma tujuh volt. Setiap kenaikan lima puluh sembilan milivolt melipatsepuluhkan arus, angka yang sama dengan persamaan Nernst, karena keduanya berasal dari faktor Boltzmann.",
        "hl": [
          "faktor Boltzmann"
        ],
        "pause": 0.7
      },
      {
        "text": "Dalam LED, elektron yang menyeberang sambungan jatuh ke lubang dan memancarkan foton berenergi sebesar celah pita. Galium arsenida memancarkan inframerah delapan ratus tujuh puluh tiga nanometer, galium fosfida hijau lima ratus empat puluh sembilan nanometer.",
        "hl": [
          "celah pita"
        ],
        "pause": 0.7
      },
      {
        "text": "Jadi warna LED ditentukan oleh kimia bahannya. Sel surya bekerja sebaliknya: foton menciptakan pasangan elektron dan lubang, dan medan di sambungan memisahkan keduanya menjadi arus.",
        "hl": [
          "kimia bahannya"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "cell",
    "chapter": "44",
    "title": "Sel elektrokimia yang bekerja",
    "mood": "resolve",
    "part": 7,
    "lead": 1.2,
    "tail": 1.6,
    "lines": [
      {
        "text": "Persamaan Nernst memberi tegangan sel ketika tidak ada arus. Begitu arus mengalir, baterai memberi tegangan lebih kecil, dan sel elektrolisis butuh tegangan lebih besar.",
        "hl": [
          "Begitu arus mengalir"
        ],
        "pause": 0.7
      },
      {
        "text": "Selisihnya disebut tegangan lebih. Penyebabnya penurunan I R di larutan, energi aktivasi reaksi di permukaan elektrode, dan pereaksi yang habis di dekat elektrode.",
        "hl": [
          "tegangan lebih"
        ],
        "pause": 0.7
      },
      {
        "text": "Tegangan lebih aktivasi naik secara logaritmis dengan rapat arus. Ini persamaan Tafel: eta sama dengan b kali log i per i nol.",
        "hl": [
          "persamaan Tafel"
        ],
        "pause": 0.7
      },
      {
        "text": "Elektrode dengan i nol satu mikroampere per sentimeter persegi dan kemiringan nol koma satu dua volt, pada rapat arus nol koma satu ampere per sentimeter persegi, membutuhkan tegangan lebih sekitar nol koma enam volt.",
        "hl": [
          "nol koma enam volt"
        ],
        "pause": 0.7
      },
      {
        "text": "Itu sebabnya elektrolisis air yang secara teori butuh satu koma dua tiga volt, dalam praktik dijalankan sekitar dua volt. Efisiensi tegangannya hanya enam puluh dua persen, sisanya menjadi kalor.",
        "hl": [
          "enam puluh dua persen"
        ],
        "pause": 0.7
      },
      {
        "text": "Untuk pelepasan hidrogen, i nol pada platina sekitar sepuluh pangkat minus tiga, pada raksa sepuluh pangkat minus dua belas ampere per sentimeter persegi. Katalis elektrokimia bekerja dengan menurunkan tegangan lebih.",
        "hl": [
          "menurunkan tegangan lebih"
        ],
        "pause": 1.0
      }
    ]
  },
  {
    "id": "recap",
    "chapter": "45",
    "title": "Rangkuman",
    "mood": "resolve",
    "lead": 1.0,
    "tail": 1.6,
    "lines": [
      {
        "text": "Mari kita rangkum perjalanan panjang ini.",
        "hl": [
          "rangkum"
        ],
        "pause": 0.7
      },
      {
        "text": "Muatan ada dua jenis, terkuantisasi, dan kekal. Gayanya mengikuti hukum Coulomb, sebanding hasil kali muatan dan berbanding terbalik dengan kuadrat jarak.",
        "hl": [
          "hukum Coulomb"
        ],
        "pause": 0.7
      },
      {
        "text": "Muatan mengubah ruang menjadi medan. Hukum Gauss menghubungkan fluks dengan muatan di dalam, dan di dalam konduktor medannya nol.",
        "hl": [
          "Hukum Gauss"
        ],
        "pause": 0.7
      },
      {
        "text": "Energi menyederhanakan semuanya: potensial, elektronvolt, kapasitor yang menyimpan energi di medan, dan dielektrik yang melemahkan gaya. Di air, gaya Coulomb dibagi tujuh puluh delapan koma lima, dan itulah sebabnya garam larut.",
        "hl": [
          "garam larut"
        ],
        "pause": 0.7
      },
      {
        "text": "Momen dipol, energi kisi, ikatan hidrogen, dan awan ion semuanya hukum Coulomb dalam wujud kimia.",
        "hl": [
          "wujud kimia"
        ],
        "pause": 0.7
      },
      {
        "text": "Muatan yang mengalir menjadi arus. Hukum Ohm, daya I kuadrat R, hukum Kirchhoff, dan rangkaian RC mengatur ke mana dan seberapa cepat ia mengalir.",
        "hl": [
          "mengalir menjadi arus"
        ],
        "pause": 0.7
      },
      {
        "text": "Dan di elektrode, listrik bertemu kimia: muatan menjadi mol lewat tetapan Faraday, tegangan menjadi energi bebas, dan celah pita menjadi warna.",
        "hl": [
          "listrik bertemu kimia"
        ],
        "pause": 1.0
      },
      {
        "text": "Berikutnya, muatan yang bergerak melahirkan gaya baru: kemagnetan.",
        "hl": [
          "kemagnetan"
        ],
        "pause": 1.2
      }
    ]
  },
  {
    "id": "outro",
    "chapter": "",
    "title": "Penutup",
    "mood": "outro",
    "fixed": 16,
    "lines": []
  }
];
