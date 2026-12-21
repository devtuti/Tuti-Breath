#!/usr/bin/env python3
"""
TutiBreath — оптимизация картинок (JPG/PNG -> WebP) + безопасные имена файлов.

Использование (из корня сайта):
    pip install pillow
    python tools/optimize_images.py            # конвертировать все JPG/PNG
    python tools/optimize_images.py --delete   # и удалить оригиналы

Что делает:
  * images/**/x.jpg  ->  images/**/x-slug.webp (длинная сторона до 900 px, качество 80)
  * имя файла: латиница, цифры и дефис (пробелы, кириллица, апострофы убираются)
  * заменяет старые пути в data/products.js на новые автоматически
Логотип (images/logo) не трогается.
"""
import re, sys, json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "images"
DATA = ROOT / "data" / "products.js"
MAX_SIDE, QUALITY = 900, 80
DELETE = "--delete" in sys.argv

TR = dict(zip("абвгдеёжзийклмнопрстуфхцчшщъыьэюя",
              ["a","b","v","g","d","e","e","zh","z","i","y","k","l","m","n","o","p","r","s","t","u","f","h","c","ch","sh","sch","","y","","e","yu","ya"]))

def slug(name: str) -> str:
    s = "".join(TR.get(ch, ch) for ch in name.lower())
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or "img"

def main():
    mapping = {}
    for f in sorted(IMG.rglob("*")):
        if f.suffix.lower() not in (".jpg", ".jpeg", ".png"): continue
        if "logo" in f.parts: continue
        new = f.with_name(slug(f.stem) + ".webp")
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        im.save(new, "WEBP", quality=QUALITY, method=6)
        old_rel = f.relative_to(ROOT).as_posix()
        new_rel = new.relative_to(ROOT).as_posix()
        mapping[old_rel] = new_rel
        print(f"{old_rel}  ->  {new_rel}  ({new.stat().st_size//1024} KB)")
        if DELETE: f.unlink()
    if DATA.exists() and mapping:
        txt = DATA.read_text(encoding="utf8")
        for o, n in mapping.items(): txt = txt.replace(o, n)
        DATA.write_text(txt, encoding="utf8")
        print(f"\nОбновлено путей в data/products.js: {len(mapping)}")

if __name__ == "__main__":
    main()
