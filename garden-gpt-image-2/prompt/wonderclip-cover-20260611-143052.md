# 作品封面 Prompt · 万镜一刻 WonderClip
**任务 ID**：wonderclip-cover-20260611-143052
**目标工具**：gpt-image-2（OpenAI 兼容网关）
**比例**：1024×1536（竖版 2:3，大广赛作品集标准）
**模式**：Mode C（仅 prompt，宿主出图）

---

## 主 Prompt（直接复制给 gpt-image-2）

```
A cinematic editorial magazine cover for a 2026 student design competition, vertical 2:3 ratio, 1024x1536 pixels.

Main visual: A floating, slightly-tilted film clapperboard (拍板) merged with a translucent vintage camera lens iris — the iris is composed of rotating amber-gold kaleidoscopic mirrors arranged in an 8-fold mandala, with warm cream light pouring through. The clapperboard is matte black with elegant ivory slip-stick, and engraved text on it reads "万镜一刻 · WONDERCLIP" in thin ivory. Behind it, an infinite cinematic bokeh of a 18-25 year old Asian student creative, eyes focused, in a soft-lit campus film studio, holding a yellow pencil, only their silhouette and warm rim-light are visible. The mirror-iris occupies upper-right two-thirds of frame; the clapperboard is lower-left one-third; the student silhouette is faintly behind, between the two.

Type composition (LAYERED — DO NOT COLLAPSE):
  1. Top kicker: tiny uppercase "—" in ivory on amber gradient pill
  2. Top-left masthead: "万镜一刻 WonderClip" in Cormorant Garamond italic 96pt, ivory with subtle amber gradient on the Chinese characters
  3. Top-right: a small jade-green AIGC badge with single live dot + tiny text "AIGC FULL CHAIN"
  4. Mid-left vertical: rotated 90° "ISSUE 18 / 2026" in JetBrains Mono 9pt, ivory
  5. Center-left massive headline (English): "Tell stories," in Cormorant Garamond italic 120pt ivory
  6. Center-left second line (amber): "not slides." in italic 120pt warm amber #D4A574
  7. Below headline sub-deck: "Four AI agents · One canvas · Fifteen minutes, one cut." in Cormorant italic 16pt ivory 78% opacity
  8. Bottom-left vertical Chinese tagline: "编剧 / 导演 / 声音 / 剪辑" — four Chinese film-crew role words stacked, in Noto Serif SC weight 900 amber 14pt each, separated by tiny ivory circles
  9. Bottom-left three stat numbers: 15' (fifteen minutes) · 0 (zero skill threshold) · 100% (AIGC compliance) — italic 36pt amber, separated by thin ivory dividers
  10. Bottom-center: "Begin the take." in Cormorant italic 14pt jade-green
  11. Bottom-right corner: a single thin vertical rule, with "SCENE 01 / 13 · WONDERCLIP STUDIO" rotated -90° 8pt JetBrains Mono ivory
  12. Very bottom-left footer: "第 18 届全国大学生广告艺术大赛 · 阿里云 通义系列 命题组" in Noto Sans SC 9pt ivory
  13. Very bottom-right footer: a tiny "POWERED BY TONGYI 4-AGENT RUNTIME" in 8pt JetBrains Mono ivory
  14. Faint barcode / ISBN in the lower-right corner, scaled down

Color palette: warm cream background (#FAF3E7) with deep umber ink accents, amber gold (#D4A574 / #B8854E) for type, a single jade-green (#2f8a63) signal dot in the AIGC badge, ivory (#F5EFE2) for the headline. NO blue, NO purple, NO pure black — strictly cream/amber/umber/jade limited palette.

Lighting: warm sunset studio light from upper-left, casting a soft amber glow across the clapperboard and the kaleidoscope iris. The student silhouette behind has a rim-light from camera-right. Subtle paper grain (low-frequency fractalNoise) overlays the whole image at 4% opacity.

Mood: editorial, cinematic, contemplative, premium. Like a New York Times Magazine cover crossed with an Apple Keynote hero moment, but warmer, more human. No clichés (no glowing circuits, no VR headsets on faces, no AI robot tropes). The wonder comes from the 8-fold amber mandala mirror iris and the young student's focused creative act.

Must not include: any logos of real brands (Apple, Microsoft, Google), any watermark, any signature of an existing photographer, any text in languages other than Chinese and English, any bright saturated colors outside the cream-amber-jade palette, any cartoonish / chibi / anime style. The aesthetic is literary, cinematic, premium print magazine quality.

Negative prompt (if the tool supports): "blue, purple, green background, neon, cyberpunk, futuristic UI, photorealistic portrait close-up, anime, chibi, low quality, blurry, watermark, signature, text artifacts, extra fingers, deformed hands, busy composition"
```

## 中文简化版（备选 prompt）

```
垂直 2:3 杂志封面，2026 年大学生设计竞赛风格。
主视觉：浮在空中的电影拍板（哑光黑 + 象牙色压条），与一个半透明的老式相机光圈融合 — 光圈由 8 段旋转的琥珀金万花筒镜子组成，暖米色光线从镜缝中透出。拍板压条上刻着细象牙字"万镜一刻 · WONDERCLIP"。
拍板右后方虚化一个 18-25 岁东亚学生创意者的剪影，在柔光校园片场，手持黄色铅笔，只显轮廓与暖边光。
标题层级（不要合并）：
  - 顶部刊名：万镜一刻 WonderClip（Cormorant 衬线斜体 96pt，象牙色，汉字带琥珀渐变）
  - 顶部右侧：jade 绿 AIGC 小徽章（带脉冲点 + "AIGC FULL CHAIN" 小字）
  - 中部主标题（英文）：Tell stories, / not slides.（衬线斜体 120pt，象牙 + 暖琥珀 #D4A574）
  - 主标题下副文：Four AI agents · One canvas · Fifteen minutes, one cut.（衬线 16pt ivory 78%）
  - 左下垂直中文字：编剧 / 导演 / 声音 / 剪辑（Noto 思源宋体 900，琥珀色 14pt）
  - 左下三个数字：15' · 0 · 100%（斜体 36pt 琥珀色 + 细 ivory 分隔线）
  - 底部中央：Begin the take.（衬线斜体 14pt jade 绿）
  - 底部右侧 SCENE 01/13（JetBrains Mono 8pt ivory）
  - 底部左侧：第 18 届全国大学生广告艺术大赛 · 阿里云 通义系列 命题组
  - 底部右侧：POWERED BY TONGYI 4-AGENT RUNTIME
调色：暖米色背景 + 深棕墨 + 琥珀金（#D4A574 / #B8854E）+ 一处 jade 绿（#2f8a63）+ ivory（#F5EFE2）。禁蓝、禁紫、禁纯黑、禁霓虹。
光照：暖夕片场光从左上，打在拍板与万花筒光圈上。背景学生剪影有右侧 rim-light。整图叠 4% 极低频纸纹噪点。
氛围：编辑感、电影感、克制、文学感。NYT 杂志 + Apple Keynote 暖版。
```

## 必读执行说明

- 工具：gpt-image-2（OpenAI 或你环境里兼容 GPT-image-2 的网关）
- 比例：1024×1536（竖版 2:3）— 大广赛作品集 + 朋友圈缩略图最常用
- 模型质量：选择 `quality: high` 或 `hd`
- 输出 1 张即可；若想试 A/B，建议主图 + 上面"中文简化版" 2 张对比
- 中文渲染：gpt-image-2 对中文字符渲染可能存在瑕疵（笔画断、错字），如发现建议：
  1. 调小字号、避开复杂字符
  2. 用纯中文简化版（字少）
  3. 或后期用 Canva / Figma 叠字

## 推荐调参

| 参数 | 建议 |
|---|---|
| size | 1024×1536（竖版）/ 1536×1024（横版） |
| quality | high |
| n | 4（一次出 4 张选最好的一张） |
| style | natural（不要 vivid） |
