# 万镜一刻 WonderClip · WonderClip Studio

> 第 18 届全国大学生广告艺术大赛 · H. UI 类（PC 端网页设计）
> 命题：阿里云「AI 无界 创意赋新章」· **AIGC 全链路创作**

**在线访问**：[https://zengyi-thinking.github.io/daguangsai/](https://zengyi-thinking.github.io/daguangsai/)

## 项目简介

万镜一刻（WonderClip）— 阿里云通义系列 4-Agent 协作的 AI 视频创作工作台。本作品
是为该工作台设计的 **PC 端完整主流程界面**，共 13 屏，覆盖登录、创作、模板、协作、
编辑、生成、导出、个人中心全链路。

## 4 Agent（通义系列 · 全链路）

| 角色 | Agent | 任务 |
|---|---|---|
| 编剧 | **通义千问** · QWEN-MAX | 读懂命题、产出三幕剧本、分镜、口播 |
| 导演 | **通义万相** · WANX-2.6 | 分镜折叠为镜头、文/图生视频、运镜控制 |
| 声音 | **通义听悟** · TINGWU | 配音、字幕、节奏点、帧级声画咬合 |
| 剪辑工程 | **通义灵码** · LINGMA | 剪辑脚本、渲染管线、留痕审计、一键导出 |

## 设计系统

- **配色**：5 amber 明度（FAF3E7 / EBD2A4 / D4A574 / B8854E / 6B4520）+ 1 jade 功能色（#2F8A63）
- **字体**：Cormorant Garamond Italic（标题）+ Bricolage Grotesque（正文）+ JetBrains Mono（标签）+ Noto Serif/Sans SC（中文）
- **动效**：CSS Scroll-Driven Animations API + WebGL Fragment Shader（万镜 mandala）+ scroll-snap-type: y mandatory
- **微交互**：6 处（玻璃光泽、conic-gradient 边框、Caps 弹性、Model 徽章、Glyph 光晕、数字滚入）

## 本作品声明 · AIGC 全链路留痕

本作品由作者使用 **万镜一刻 + 通义千问 + 通义万相 + 通义听悟 + 通义灵码** 全链路 AIGC
工具完成，包括文案撰写、视觉设计、动效编排、WebGL 着色器、HTML/CSS/JS 全部代码生成。

## 部署说明

- 静态站文件在仓库**根目录**：`index.html` + `shared/` + `.nojekyll`
- GitHub Pages 设置：**Settings → Pages → Source: Deploy from a branch → main / (root)**
- 访问地址：`https://<用户名>.github.io/daguangsai/`
- 启用后约 1 分钟构建完成

## 文件结构

```
/
├── index.html              13 屏主流程（131 KB）
├── shared/
│   └── webgl-shaders.js    万镜 mandala fragment shader（5.5 KB）
├── .nojekyll               禁用 Jekyll 解析
├── README.md               本文件
└── (其他目录为项目源材料,不参与部署)
```

## 致谢

- **主创**：万镜一刻创意团队 / 阿里云 · 通义实验室
- **AIGC TOOLCHAIN**：通义千问 · 通义万相 · 通义听悟 · 通义灵码 · 万镜一刻
- **字体**：Bricolage Grotesque · Cormorant Garamond Italic · JetBrains Mono · Noto Serif/Sans SC
- **联合命题**：阿里云 × 通义系列 × 字由 · 第 18 届全国大学生广告艺术大赛
