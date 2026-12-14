"""Rebuild the GroceryBudget case-study images from the v1.8 app captures.

    python -I scripts/import-gb-v18.py

Sources (Troy's own captures, outside this repo):
  ~/Pictures/GroceryBudget/app screenshots/v1.8/          clean full-screen captures
  ~/Pictures/GroceryBudget/Appstore screenshots/v1.8.4-html/out/en-US/   App Store set (HTML)
Composites are rendered with headless Edge, then saved as WebP into public/work/grocerybudget/.
"""
import pathlib, subprocess, tempfile, time, base64, io
from PIL import Image

HOME = pathlib.Path.home()
V18 = HOME / "Pictures/GroceryBudget/app screenshots/v1.8"
STORE = HOME / "Pictures/GroceryBudget/Appstore screenshots/v1.8.4-html/out/en-US"
OUT = pathlib.Path(__file__).resolve().parent.parent / "public/work/grocerybudget"
EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
TMP = pathlib.Path(tempfile.mkdtemp())

SHOTS = {
    "cart": "Simulator Screenshot - iPhone 16 Pro Max - 2026-02-21 at 17.11.35 3.png",  # Trader Joe's cart
    "recap": "Simulator Screenshot - iPhone 17 Pro - 2026-09-08 at 17.57.08 1.png",  # $125 trip recap
    "add": "image 495-1.png",  # add sheet: scan label / say it / paste a list
    "insights": "image 495-2.png",  # weekly insights
    "prices": "Simulator Screenshot - iPhone 16 Pro Max - 2026-02-21 at 16.38.24 2.png",  # rice, price by store
    "scan": "image 495.png",  # shelf-label scan
}


def find(name):
    p = V18 / name
    if p.exists():
        return p
    # macOS screenshot names carry a narrow no-break space; match loosely
    stem = name.replace("\u202f", " ").split(" 1.png")[0][:30]
    return next(f for f in V18.iterdir() if f.name.replace("\u202f", " ").startswith(stem) and "(1)" not in f.name)


def data_uri(path):
    im = Image.open(path).convert("RGB")
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=92)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def render(html, w, h, scale=2, transparent=False):
    src = TMP / "page.html"
    png = TMP / "page.png"
    src.write_text(html, encoding="utf-8")
    png.unlink(missing_ok=True)
    args = [EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--force-device-scale-factor={scale}",
            f"--window-size={w},{h}", f"--screenshot={png}"]
    if transparent:
        args.append("--default-background-color=00000000")
    subprocess.run(args + [src.as_uri()], check=True, capture_output=True)
    for _ in range(60):
        if png.exists() and png.stat().st_size > 0:
            time.sleep(0.5)
            return Image.open(png).copy()
        time.sleep(0.5)
    raise RuntimeError("Edge produced no screenshot")


def save(im, name, max_w=2000):
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", "WEBP", quality=88, method=6)
    print(name, im.size)


PHONE_CSS = """
*{margin:0;box-sizing:border-box}
html,body{background:transparent}
.phone{position:absolute;width:var(--w);aspect-ratio:866/1875;border-radius:calc(var(--w)*.15);
  border:calc(var(--w)*.035) solid #00593f;overflow:hidden;background:#fff;
  box-shadow:0 30px 60px rgba(0,40,28,.28)}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
"""


def phone(key, left, top, w, rot=0):
    return (f'<div class="phone" style="--w:{w}px;left:{left}px;top:{top}px;transform:rotate({rot}deg)">'
            f'<img src="{data_uri(find(SHOTS[key]))}"></div>')


# Cover: three tilted phones on transparent, like the previous hero.
hero = f"""<style>{PHONE_CSS}</style>
{phone('insights', 140, 260, 560, -12)}
{phone('recap', 1430, 260, 560, 12)}
{phone('cart', 790, 90, 600, 0)}"""
save(render(hero, 2126, 1614, transparent=True), "hero-v18", max_w=3000)

# Adding items: the add sheet and the shelf-label scan, on the theme's soft tint.
pair = f"""<style>{PHONE_CSS} body{{background:#dcefe2;width:1000px;height:924px;overflow:hidden}}</style>
{phone('add', 90, 60, 380)}
{phone('scan', 530, 60, 380)}"""
save(render(pair, 1000, 924), "add-items")

# Single phone screens: shown raw, the gallery draws the rounding.
for key, name in [("cart", "cart"), ("insights", "insights-v18"), ("prices", "price-memory")]:
    im = Image.open(find(SHOTS[key])).convert("RGB")
    save(im, name, max_w=866)

# App Store set: the first six of the live en-US v1.8.4 order.
files = sorted(f for f in STORE.glob("*.html") if "(1)" not in f.name)[:6]
cells = []
for f in files:
    shot = TMP / f"{f.stem}.png"
    shot.unlink(missing_ok=True)
    subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                    "--window-size=1242,2688", f"--screenshot={shot}", f.as_uri()], check=True, capture_output=True)
    for _ in range(60):
        if shot.exists() and shot.stat().st_size > 0:
            break
        time.sleep(0.5)
    time.sleep(0.5)
    cells.append(Image.open(shot).convert("RGB"))
cw, gap, pad = 620, 36, 48
ch = round(cw * 2688 / 1242)
strip = Image.new("RGB", (pad * 2 + cw * 6 + gap * 5, pad * 2 + ch), (68, 68, 68))
for i, c in enumerate(cells):
    strip.paste(c.resize((cw, ch), Image.LANCZOS), (pad + i * (cw + gap), pad))
save(strip, "store-screenshots-v18")
