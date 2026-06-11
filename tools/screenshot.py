"""
v9 screenshot: 13 scenes (1440x900) from single HTML
"""
import sys, io
if sys.platform == "win32":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding="utf-8", errors="replace")

import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path("D:/DevProject/大广赛")
HTML_PATH = ROOT / "deliverable" / "qwen-campus-creator-os.html"
OUT_DIR = ROOT / "deliverable" / "screenshots"
OUT_DIR.mkdir(parents=True, exist_ok=True)

chrome_paths = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
]
executable_path = None
for p in chrome_paths:
    if os.path.exists(p):
        executable_path = p
        break
if not executable_path:
    print("[FAIL] No Chrome/Edge found.")
    sys.exit(1)
print(f"Browser: {executable_path}")

NUM_SCENES = 13


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=executable_path,
            headless=True,
            args=["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--use-gl=swiftshader"],
        )
        context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
        page = context.new_page()
        page.goto(f"file:///{HTML_PATH.resolve()}", wait_until="networkidle", timeout=30000)
        page.wait_for_timeout(2500)

        for i in range(1, NUM_SCENES + 1):
            page.evaluate(f"document.querySelector('.showcase').scrollTo({{top: {(i-1) * 900}, behavior: 'instant'}})")
            # Scene 3 has 9.2s of animations - wait full
            wait = 11000 if i == 3 else 3500
            page.wait_for_timeout(wait)
            out = OUT_DIR / f"{i:02d}-scene.png"
            page.screenshot(path=str(out), full_page=False, type="png")
            print(f"  [OK] {out.name} (waited {wait}ms)")

        browser.close()

    pngs = sorted(OUT_DIR.glob("*.png"))
    total_mb = sum(p.stat().st_size for p in pngs) / 1024 / 1024
    print(f"\n[DONE] {len(pngs)} PNGs in {OUT_DIR}")
    print(f"   Total: {total_mb:.2f} MB")
    for p in pngs:
        print(f"   - {p.name}  ({p.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
