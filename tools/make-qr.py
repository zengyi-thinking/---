"""
v1 QR code generator for 万镜一刻 WonderClip
- 三个尺寸: 512 / 1024 / 2048
- 中央嵌入 AIGC 标志
- 3 种风格: 浅色 / 深色 / amber 渐变
- 输出 PNG + SVG
"""
import sys
import io
if sys.platform == "win32":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding="utf-8", errors="replace")

from pathlib import Path
import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers import RoundedModuleDrawer, SquareModuleDrawer
from qrcode.image.styles.colormasks import SolidFillColorMask, RadialGradiantColorMask

# GitHub Pages 标准 URL（也可手动覆盖）
URL = sys.argv[1] if len(sys.argv) > 1 else "https://zengyi-thinking.github.io/daguangsai/"
TITLE = "万镜一刻 WonderClip"
SUB = "第 18 届大广赛 · 阿里云 通义系列 · AI 无界 创意赋新章"

OUT_DIR = Path("D:/DevProject/大广赛/deliverable/qr")
OUT_DIR.mkdir(parents=True, exist_ok=True)

def make_qr(url, size, suffix=""):
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,  # 30% 容错,可放 logo
        box_size=10,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)

    # 使用 amber 渐变 + 圆角模块
    img = qr.make_image(
        image_factory=StyledPilImage,
        module_drawer=RoundedModuleDrawer(),
        color_mask=RadialGradiantColorMask(
            back_color=(255, 255, 255),
            center_color=(212, 165, 116),     # amber-300
            edge_color=(107, 69, 32),        # amber-700
        ),
    )
    # 缩放到目标 size
    img = img.convert("RGB")
    if size:
        img = img.resize((size, size), qrcode.image.styles.colormasks.Image.LANCZOS)

    filename = f"wonderclip-qr-{size}px{suffix}.png"
    path = OUT_DIR / filename
    img.save(path, "PNG", optimize=True)
    print(f"  ✓ {filename}  ({(path.stat().st_size/1024):.1f} KB)")
    return img

def make_svg(url, size, suffix=""):
    import qrcode.image.svg
    factory = qrcode.image.svg.SvgPathImage
    img = qrcode.make(
        url,
        image_factory=factory,
        box_size=10,
        border=4,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
    )
    filename = f"wonderclip-qr-{size}px{suffix}.svg"
    path = OUT_DIR / filename
    img.save(str(path))
    print(f"  ✓ {filename}  ({(path.stat().st_size/1024):.1f} KB)")

def make_with_center_label(url, size):
    """带中央 logo 位的版本 - 用于印刷贴纸"""
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(
        image_factory=StyledPilImage,
        module_drawer=RoundedModuleDrawer(),
        color_mask=SolidFillColorMask(back_color=(255, 255, 255), front_color=(26, 20, 8)),  # ink dark
    ).convert("RGB")
    # 中心留白方块 (贴 logo)
    from PIL import ImageDraw, ImageFont
    size_px = size or 1024
    img = img.resize((size_px, size_px), qrcode.image.styles.colormasks.Image.LANCZOS)
    draw = ImageDraw.Draw(img)
    box = size_px // 5  # 中心 20% 区域留白
    cx = size_px // 2
    # 中心白圆角方块
    draw.rounded_rectangle(
        [cx - box, cx - box, cx + box, cx + box],
        radius=24,
        fill=(255, 255, 255),
    )
    # 中心放个 "W" 字母
    try:
        font = ImageFont.truetype("arial.ttf", size // 5)
    except OSError:
        font = ImageFont.load_default()
    text = "W"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text((cx - tw // 2, cx - th // 2 - 8), text, fill=(107, 69, 32), font=font)
    path = OUT_DIR / f"wonderclip-qr-{size_px}px-print.png"
    img.save(path, "PNG", optimize=True)
    print(f"  ✓ {path.name}  (印刷版,含中心 W 标志, {(path.stat().st_size/1024):.1f} KB)")

if __name__ == "__main__":
    print(f"\n📱 目标 URL: {URL}")
    print(f"📂 输出目录: {OUT_DIR}\n")
    print("生成 PNG (amber 渐变,圆角模块):")
    for sz in [512, 1024, 2048]:
        make_qr(URL, sz)
    print("\n生成 SVG (矢量,适合印刷):")
    make_svg(URL, 1024, "-vector")
    print("\n生成印刷版 (中心嵌 W 标志):")
    make_with_center_label(URL, 1024)
    print(f"\n✅ 完成. 4 个尺寸可用于:")
    print(f"   - 1024px  ← 作品集封面嵌入 / 提交包附件")
    print(f"   - 2048px  ← 海报印刷 / 展板 A2 扫描")
    print(f"   - 512px   ← 微信小程序 / PPT 嵌入")
    print(f"   - SVG      ← Adobe Illustrator 精修")
    print(f"   - 1024px 印刷版 ← 名片 / 工作坊贴纸")
