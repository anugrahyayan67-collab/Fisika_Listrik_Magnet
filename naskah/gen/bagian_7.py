from base import S, L

# Bagian 7 — Listrik dan kimia (13.9–13.11). Ditulis Claude dari buku
# (Contoh 13.41–13.44, 13.46, 13.48, 13.56, 13.57, 13.59); angka dicek di naskah/AUDIT.md.

SCENES = [
S("conductivity", "Hantaran dalam larutan", "wonder", [
    L("Bagian terakhir membawa kita kembali ke laboratorium kimia. Larutan elektrolit menghantar listrik karena ion-ionnya hanyut dalam medan, kation ke satu arah, anion ke arah lain.", ["ion-ionnya hanyut"]),  # visual: sel konduktivitas dua elektrode; ion hijau dan ungu bergerak berlawanan
    L("Ukurannya konduktivitas, kebalikan dari hambat jenis. Sel konduktivitas berisi kalium klorida nol koma nol satu molar, dengan elektrode satu sentimeter persegi berjarak satu sentimeter, berhambatan sekitar tujuh ratus delapan ohm.", ["konduktivitas"]),  # visual: R = 0,0100/(0,1413 × 1,00e-4) = 708 Ω
    L("Supaya adil antarkonsentrasi, konduktivitas dibagi konsentrasi menjadi konduktivitas molar. Untuk asam asetat nol koma nol satu molar, nilainya hanya enam belas koma dua, padahal bila terurai sempurna seharusnya tiga ratus sembilan puluh koma tujuh.", ["konduktivitas molar"]),  # visual: batang 16,2 vs 390,7 S·cm²/mol
    L("Hanya molekul yang terion yang menghantar. Jadi derajat ionisasinya enam belas koma dua dibagi tiga ratus sembilan puluh koma tujuh, sekitar empat persen, dan tetapan asamnya sekitar satu koma delapan kali sepuluh pangkat minus lima.", ["empat persen"]),  # visual: α = 0,0415; Ka = cα²/(1−α) = 1,8e-5; dari 100 molekul hanya 4 yang terurai
    L("Dengan cara inilah Arrhenius dan Ostwald membuktikan bahwa elektrolit terurai menjadi ion, hanya dengan mengukur hambatan.", ["Arrhenius dan Ostwald"], 1.0),  # visual: jembatan Wheatstone kecil terhubung ke sel konduktivitas
], part=7),
S("electrolysis", "Elektrolisis dan hukum Faraday", "build", [
    L("Dalam elektrolisis, sumber ggl luar memaksa reaksi yang tidak spontan. Karena muatan terkuantisasi, banyaknya zat yang bereaksi sebanding dengan muatan yang dialirkan.", ["sebanding dengan muatan"]),  # visual: sel elektrolisis CuSO₄; elektron masuk katode, Cu²⁺ mengendap
    L("Jumlah mol zat sama dengan muatan dibagi z kali tetapan Faraday, sembilan puluh enam ribu empat ratus delapan puluh lima coulomb per mol elektron.", ["tetapan Faraday"]),  # visual: kartu n = Q/(zF); F = 96 485 C/mol
    L("Arus dua ampere selama tiga puluh menit membawa tiga ribu enam ratus coulomb. Untuk tembaga yang menerima dua elektron, itu nol koma nol satu delapan tujuh mol, satu koma satu sembilan gram tembaga.", ["satu koma satu sembilan gram"]),  # visual: Q = 2,00 × 1800 = 3600 C; n = 0,01866 mol; m = 1,19 g; lapisan tembaga menebal
    L("Amperemeter dan stopwatch menggantikan neraca. Cara analisis ini, kulometri, termasuk yang paling teliti dalam kimia.", ["kulometri"]),  # visual: neraca memudar, diganti amperemeter dan jam
    L("Pada elektrolisis air, setiap molekul hidrogen butuh dua elektron dan setiap molekul oksigen empat. Maka volume hidrogen selalu dua kali volume oksigen, sesuai rumus H dua O.", ["dua kali volume oksigen"], 1.0, tts="Pada elektrolisis air, setiap molekul hidrogen butuh dua elektron dan setiap molekul oksigen empat. Maka volume hidrogen selalu dua kali volume oksigen, sesuai rumus ha dua o."),  # visual: tabung Hofmann: gelembung H₂ dan O₂ naik, kolom gas 2 : 1
], part=7),
S("galvanic", "Sel Galvani: ggl dari reaksi kimia", "bright", [
    L("Sel Galvani membalik elektrolisis: reaksi spontan menghasilkan arus. Pada sel Daniell, seng teroksidasi di anode, ion tembaga tereduksi di katode, dan elektron mengalir lewat kawat luar.", ["Sel Galvani"]),  # visual: sel Daniell: Zn | Zn²⁺ ‖ Cu²⁺ | Cu, jembatan garam, elektron mengalir di kawat
    L("Energi listrik yang dihasilkan sama dengan energi bebas reaksi: delta G sama dengan minus z F E.", ["energi bebas reaksi"]),  # visual: kartu ΔG = −zFE
    L("Untuk sel Daniell, E standarnya satu koma satu nol volt, jadi delta G sekitar minus dua ratus dua belas kilojoule per mol. Satu volt per elektron setara sembilan puluh enam koma lima kilojoule per mol, empat puluh kali RT.", ["minus dua ratus dua belas"]),  # visual: −(2)(96485)(1,10) = −212 kJ/mol
    L("Itulah sebabnya tegangan sel kimia selalu sekitar satu sampai beberapa volt: besarnya ditentukan oleh energi reaksi kimia.", ["satu sampai beberapa volt"]),  # visual: deretan baterai dan sel: 1,1 V; 1,5 V; 3,7 V
    L("Tegangan juga bergantung pada konsentrasi, menurut persamaan Nernst. Setiap perubahan sepuluh kali pada hasil bagi reaksi menggeser tegangan lima puluh sembilan milivolt dibagi z. pH meter bekerja dengan prinsip ini.", ["persamaan Nernst"], 1.0),  # visual: grafik E vs log Q menurun; elektrode kaca pH meter, 59,2 mV per pH
], part=7),
S("semicond", "Semikonduktor", "wonder", [
    L("Mengapa tembaga menghantar sepuluh pangkat dua puluh kali lebih baik daripada kaca? Jawabannya kuantum. Ketika banyak atom bergabung, tingkat energinya melebar menjadi pita.", ["menjadi pita"]),  # visual: tingkat energi atom tunggal terpecah menjadi pita saat atom-atom mendekat
    L("Pada logam, pita teratasnya terisi sebagian, jadi elektron mudah bergerak. Pada isolator, ada celah lebar yang tidak bisa dilompati. Semikonduktor berada di antaranya, dengan celah sekitar satu elektronvolt.", ["celah sekitar satu elektronvolt"]),  # visual: tiga diagram pita berdampingan: logam, semikonduktor (celah 1,12 eV untuk Si), isolator
    L("Silikon murni hanya punya sedikit elektron bebas. Tambahkan satu atom fosfor tiap sejuta atom silikon, dan elektron bebasnya bertambah lima juta kali. Ini semikonduktor tipe n. Boron menghasilkan lubang, tipe p.", ["lima juta kali"]),  # visual: kisi Si; satu P menyumbang elektron, satu B meninggalkan lubang; 5e22/1e16 = 5e6
    L("Sambungan tipe p dan tipe n membentuk dioda, yang hanya mengalirkan arus ke satu arah.", ["dioda"]),  # visual: sambungan p–n; arus maju mengalir, arus balik tertahan
    L("Dalam LED, elektron yang menyeberang sambungan jatuh ke lubang dan memancarkan foton berenergi sebesar celah pita. Galium arsenida memancarkan inframerah delapan ratus tujuh puluh tiga nanometer, galium fosfida hijau lima ratus empat puluh sembilan nanometer.", ["celah pita"]),  # visual: λ = 1240/Eg: GaAs 873 nm (IR), GaP 549 nm (hijau), GaN 365 nm (UV); LED menyala dengan warnanya
    L("Jadi warna LED ditentukan oleh kimia bahannya. Sel surya bekerja sebaliknya: foton menciptakan pasangan elektron dan lubang, dan medan di sambungan memisahkan keduanya menjadi arus.", ["kimia bahannya"], 1.0),  # visual: foton masuk sel surya, pasangan e⁻/lubang terpisah, arus mengalir
], part=7),
S("cell", "Sel elektrokimia yang bekerja", "resolve", [
    L("Persamaan Nernst memberi tegangan sel ketika tidak ada arus. Begitu arus mengalir, baterai memberi tegangan lebih kecil, dan sel elektrolisis butuh tegangan lebih besar.", ["Begitu arus mengalir"]),  # visual: dua grafik V vs I: baterai turun, elektrolisis naik dari nilai kesetimbangan
    L("Selisihnya disebut tegangan lebih. Penyebabnya penurunan I R di larutan, energi aktivasi reaksi di permukaan elektrode, dan pereaksi yang habis di dekat elektrode.", ["tegangan lebih"]),  # visual: tangga tegangan: E_kes + IR + η_akt + η_kons
    L("Tegangan lebih aktivasi naik secara logaritmis dengan rapat arus. Ini persamaan Tafel: eta sama dengan b kali log i per i nol.", ["persamaan Tafel"]),  # visual: kartu η = b log(i/i₀); grafik η vs log i lurus
    L("Elektrode dengan i nol satu mikroampere per sentimeter persegi dan kemiringan nol koma satu dua volt, pada rapat arus nol koma satu ampere per sentimeter persegi, membutuhkan tegangan lebih sekitar nol koma enam volt.", ["nol koma enam volt"]),  # visual: η = 0,12 × log(1e5) = 0,60 V
    L("Itu sebabnya elektrolisis air yang secara teori butuh satu koma dua tiga volt, dalam praktik dijalankan sekitar dua volt. Efisiensi tegangannya hanya enam puluh dua persen, sisanya menjadi kalor.", ["enam puluh dua persen"]),  # visual: 1,23/2,0 = 62%; batang kalor merah muda
    L("Untuk pelepasan hidrogen, i nol pada platina sekitar sepuluh pangkat minus tiga, pada raksa sepuluh pangkat minus dua belas ampere per sentimeter persegi. Katalis elektrokimia bekerja dengan menurunkan tegangan lebih.", ["menurunkan tegangan lebih"], 1.0),  # visual: dua garis Tafel: platina (rendah) vs raksa (tinggi); selisih sembilan dekade
], part=7),
]
