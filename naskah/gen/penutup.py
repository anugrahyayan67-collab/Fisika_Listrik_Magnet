from base import S, L

CLOSE = [
S("recap", "Rangkuman", "resolve", [
    L("Mari kita rangkum perjalanan panjang ini.", ["rangkum"]),  # visual: tujuh pulau tampil kecil
    L("Muatan ada dua jenis, terkuantisasi, dan kekal. Gayanya mengikuti hukum Coulomb, sebanding hasil kali muatan dan berbanding terbalik dengan kuadrat jarak.", ["hukum Coulomb"]),  # visual: kartu 1: F = kq₁q₂/r²
    L("Muatan mengubah ruang menjadi medan. Hukum Gauss menghubungkan fluks dengan muatan di dalam, dan di dalam konduktor medannya nol.", ["Hukum Gauss"]),  # visual: kartu 2: E, Φ = Q/ε₀
    L("Energi menyederhanakan semuanya: potensial, elektronvolt, kapasitor yang menyimpan energi di medan, dan dielektrik yang melemahkan gaya. Di air, gaya Coulomb dibagi tujuh puluh delapan koma lima, dan itulah sebabnya garam larut.", ["garam larut"]),  # visual: kartu 3: V, C = ε₀A/d, εᵣ = 78,5; garam larut di gelas
    L("Momen dipol, energi kisi, ikatan hidrogen, dan awan ion semuanya hukum Coulomb dalam wujud kimia.", ["wujud kimia"]),  # visual: kartu 4: molekul air, kisi NaCl, awan ion
    L("Muatan yang mengalir menjadi arus. Hukum Ohm, daya I kuadrat R, hukum Kirchhoff, dan rangkaian RC mengatur ke mana dan seberapa cepat ia mengalir.", ["mengalir menjadi arus"]),  # visual: kartu 5–6: V = IR, P = I²R, τ = RC
    L("Dan di elektrode, listrik bertemu kimia: muatan menjadi mol lewat tetapan Faraday, tegangan menjadi energi bebas, dan celah pita menjadi warna.", ["listrik bertemu kimia"], 1.0),  # visual: kartu 7: n = Q/zF, ΔG = −zFE, λ = hc/Eg
    L("Berikutnya, muatan yang bergerak melahirkan gaya baru: kemagnetan.", ["kemagnetan"], 1.2),  # visual: arus di kawat memunculkan lingkaran medan magnet ungu samar
], lead=1.0, tail=1.6),
S("outro", "Penutup", "outro", [], chapter=False, fixed=16),
]
