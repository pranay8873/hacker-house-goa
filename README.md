# 🌴 HH Goa 2026 · Frame / ID Card Generator

Task #1 for **HH Goa 2026** (Hacker House Goa, Oct 28–31 2026, hosted by **2:47pm Studio**).

A single-page web app that turns any photo into an instantly recognizable **HH Goa 2026 badge frame** — branded, shareable, and downloadable as PNG. Built with plain HTML/CSS/JS — zero dependencies, no build step.

## ✨ Features

- 🌴 **Branded tropical / beach-hacker frame** — sunset gradient, palm silhouettes, "HH GOA 2026" wordmark, "GOA, INDIA · 28–31 OCT 2026" chip, `#FrameInGoa` footer
- 📷 **Upload any photo** — auto-fit into a circular badge (no manual cropping, cover-crop handled automatically)
- 🎲 **Auto-generated Builder Class** — rule-based random titles like "Full-Stack Nomad" or "AI Tinkerer"; hit the dice to re-roll
- ✍️ **Personalized fields** — name, stack/role, and builder class per person
- ⬇ **1-click Download PNG** — canvas composite rendered at 1080×1350
- 🐦 **1-click Share to X** — opens the X/Twitter intent pre-filled with your caption + `#FrameInGoa`
- 👥 **Team mode** — merge 2–3 members (photo + name + stack + class each) into one shared frame
- ⚡ Live canvas preview — the frame updates as you type; upload-to-shareable-output takes seconds

## 🚀 Run it

No build tools needed. Either:

1. **Double-click `index.html`** to open directly in a browser, or
2. Serve the folder:

```bash
python -m http.server 4173
# then open http://localhost:4173
```

## 📁 Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, controls, preview canvas |
| `styles.css` | Tropical dark theme, layout, interactions |
| `app.js` | Canvas renderer, uploads, builder-class generator, download & share |

## ✅ Requirement checklist

- [x] Instantly recognizable HH Goa 2026 identity (branded frame/theme)
- [x] 1-click download button
- [x] 1-click "Share to X" button (pre-filled with `#FrameInGoa`)
- [x] Works on any uploaded photo — no manual cropping required
- [x] Personalized fields: name, tech stack, and generated "builder class"
- [x] Upload-to-shareable-output flow takes seconds, not steps
- [x] Supports combining multiple people/teammates into one shared frame
