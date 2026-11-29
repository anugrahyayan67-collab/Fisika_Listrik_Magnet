"""Fungsi bersama untuk naskah: L (baris) dan S (adegan). Dipakai bagian_N.py dan gen.py."""
import re

P = 0.7


def L(text, hl=None, pause=P, tts=None):
    d = {"text": text}
    if hl:
        missing = [h for h in hl if h not in text]
        assert not missing, f"hl tidak ada di teks: {missing} :: {text}"
        d["hl"] = hl
    assert not re.search(r"\d", text), f"angka harus ditulis sebagai kata: {text}"
    d["pause"] = pause
    if tts:
        d["tts"] = tts
    return d


def S(id, title, mood, lines, part=None, lead=1.2, tail=1.6, chapter=True, **kw):
    d = {"id": id, "chapter": "" if not chapter else "?", "title": title, "mood": mood}
    if part:
        d["part"] = part
    if lines:
        d["lead"] = lead
        d["tail"] = tail
    d.update(kw)
    d["lines"] = lines
    return d
