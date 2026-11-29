"""Menyusun src/script.ts dari pembuka + bagian_1..7 + penutup.
    cd naskah/gen && python3 gen.py
"""
import importlib, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from base import S, L

OPEN = []   # diisi di pembuka.py
CLOSE = []  # diisi di penutup.py
try:
    from pembuka import OPEN
    from penutup import CLOSE
except ImportError:
    pass

scenes = list(OPEN)
for n in range(1, 8):
    try:
        mod = importlib.import_module(f"bagian_{n}")
    except ImportError:
        continue
    for s in mod.SCENES:
        s["part"] = n
    scenes += mod.SCENES
scenes += CLOSE

num = 0
ids = set()
for s in scenes:
    assert s["id"] not in ids, s["id"]
    ids.add(s["id"])
    if s["chapter"] == "?":
        num += 1
        s["chapter"] = f"{num:02d}"

chars = sum(len(l["text"]) for s in scenes for l in s["lines"])
BATAS = 50000  # sisa kredit ElevenLabs 10.953 × 5 karakter/kredit ≈ 54.700, dikurangi cadangan ±8 %
print(f"{len(scenes)} adegan, {sum(len(s['lines']) for s in scenes)} baris, {chars} karakter (≈ {chars/680:.0f} menit)")

if chars > BATAS:
    print(f"!! MELEBIHI BATAS {BATAS} karakter (kredit ElevenLabs tidak cukup) — pangkas naskah")
root = os.path.join(os.path.dirname(__file__), "..", "..")
head = open(os.path.join(root, "src", "script.ts")).read().split("export const SCRIPT")[0]
out = head + "export const SCRIPT: SceneScript[] = " + json.dumps(scenes, ensure_ascii=False, indent=2) + ";\n"
if "--tulis" in sys.argv:
    open(os.path.join(root, "src", "script.ts"), "w").write(out)
    print("ditulis: src/script.ts")
