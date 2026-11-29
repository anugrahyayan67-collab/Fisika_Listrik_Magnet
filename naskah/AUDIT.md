# Audit angka — Listrik versi lengkap (Fisika Umum Bab 12–13)

Konvensi: k = 8,99×10⁹ N·m²/C², e = 1,602×10⁻¹⁹ C, ε₀ = 8,85×10⁻¹² C²/(N·m²), F = 96 485 C/mol, k_BT(298 K) = 0,0257 eV.
Semua angka di bawah dihitung ulang dengan Python (kolom "Cek"). Mengubah angka di naskah = rekam ulang baris.

| Adegan | Angka di narasi | Cek Python |
|---|---|---|
| ionforce | Na⁺–Cl⁻ 0,236 nm → gaya ≈ 4,1 nN | 4.14 nN |
| ev | 1 eV = 1,602×10⁻¹⁹ J; ke/(r) 1,440 eV·nm | 1.440 eV·nm |
| capacitor | 100 cm², 1 mm → 89 pF; 12 V → 1,1 nC | 88.5 pF, 1.06 nC |
| capenergy | 70 µF, 5000 V → 875 J; ÷5 ms ≈ 1,8×10⁵ W | 875 J, 1.75e+05 W |
| gradient | 12 V / 3 mm = 4000 V/m; Na⁺Cl⁻ −6,10 + 1,53 = −4,57 eV | 4000 V/m, -4.57 eV |
| solvent | 5,1 eV ÷ 78,5 ≈ 0,065 eV ≈ 2,5 k_BT | 0.065 eV, 2.53 kT |
| polar | HCl 1,08 D, 127 pm → δ ≈ 0,18; air 2·1,51·cos52,25° = 1,85 D | 0.177, 1.85 D |
| lattice | M=1,748 → −8,93 eV = −861 kJ/mol; ×7/8 = 754 | 8.93 eV, 861, 754 |
| intermol | Na⁺–air 0,24 nm → −93 kJ/mol; air–air 0,28 nm → −19 kJ/mol | 93, 19 kJ/mol |
| debye | λ_D = 0,304/√I: 0,01 → 3,0; 0,04 → 1,5; 0,15 → 0,79 nm | 3.04, 1.52, 0.78 nm |
| activity | γ(0,01 M) ≈ 0,89; AgCl s = 1,3e-5/γ ≈ 1,5e-5 | 0.889, 1.46e-05 |
| current | 1 A ≈ 6,2×10¹⁸ e/s; 1 mol e⁻ ≈ 27 jam; 3000 mA·h → 0,11 mol | 6.24e+18, 26.8 h, 0.112 mol |
| drift | Cu 1 mm², 1 A → v_d ≈ 7,4×10⁻⁵ m/s; 1 m ≈ 3,8 jam | 7.37e-05 m/s, 3.77 h |
| resistivity | Cu 10 m, 1 mm² → 0,17 Ω; Pt 138,5 Ω → 98 °C | 0.168 Ω, 98.2 °C |
| microR | τ = m/(ne²ρ) ≈ 2,5×10⁻¹⁴ s; ℓ ≈ 39 nm ≈ 150 atom | 2.49e-14 s, 39 nm |
| power | 60 W/220 V → 0,27 A, 807 Ω; 100 kW: 220 V → 413 kW, 20 kV → 50 W | 0.273 A, 807 Ω, 413 kW, 50 W |
| body | 220 V / 100 kΩ = 2,2 mA; / 1500 Ω = 150 mA | 2.2, 147 mA |
| emf | 1,5 V, r 0,5, R 2,5 → 0,50 A, 1,25 V; aki r = 0,040 Ω; 315 A; ≈ 990 W | 0.50 A, 0.040 Ω, 315 A, 992 W |
| series | 6∥3 + 4 = 6 Ω → 2 A; 0,67 + 1,33 A; dua lampu 60 W seri → 15 W | 6 Ω, 0.67+1.33, 15.0 W |
| kirchhoff | I₁ 2,31; I₂ −0,46; I₃ 1,85 A; 27,7 = 2,8 + 24,9 W | 2.31, -0.46, 1.85; 27.7, 2.8, 24.9 |
| meters | shunt 0,050 Ω; voltmeter 3,33 V; Wheatstone 100 Ω; potensiometer 1,450 V | 0.050, 3.33, 100, 1.450 |
| rc | τ = 1 s, V(2 s) = 10,4 V; defibrilator τ 3,5 ms, 100 A, 1 % pada 16 ms | 10.38 V, 3.5 ms, 16.1 ms |
| conductivity | KCl 0,01 M → 708 Ω; asam asetat α = 0,0415, Ka ≈ 1,8×10⁻⁵ | 708 Ω, 0.0415, 1.79e-05 |
| electrolysis | 2 A × 30 min → 0,0187 mol → 1,19 g Cu; Al 1 ton ≈ 1,07×10¹⁰ C ≈ 13 400 kWh | 0.0187 mol, 1.19 g, 1.07e+10 C, 13411 kWh |
| galvanic | Daniell ΔG ≈ −212 kJ/mol; 96,5 kJ/mol ≈ 39 RT; saraf K⁺ −89 mV | -212, 38.9, -89 mV |
| semicond | 5e22/1e16 = 5e6; 0,70 V → 0,69 A; 59 mV/dekade; λ: 873, 549, 365 nm | 5e+06, 0.69 A, 59.2 mV, 873/549/365 |
| cell | Tafel 0,12·log(10⁵) = 0,60 V; efisiensi 1,23/2,0 = 62 % | 0.60 V, 0.615 |
