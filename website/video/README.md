# GuardRAG — Master Promo Video Blueprint & Remotion Guide

This folder is the standalone Remotion project for the **GuardRAG** product launch promo video. It includes all synced app brand assets, dashboard screenshots, local self-hosted fonts, and two Remotion compositions (`GuardRAGPromo` and `GuardRAGDemo`).

---

## 1. Anti-AI-Slop Creative Direction

This promo must feel like a **real, precision-engineered product launch** — calm, confident, and grounded in actual software behavior.

### Hard Rules (Do NOT Use)
- **No static image zooming / Ken Burns scaling.** Never take a screenshot and slowly zoom `1.0 → 1.2` to fake motion. Use live React/Remotion UI components (`GuardRAGRealtimeApp`), real cursor choreography, streaming text, progress bars, and crisp viewport reveals.
- **No AI-slop templates.** Avoid generic purple/cyan neon gradients, floating holographic globes, cheesy buzzword lists, pulsing radar rings, or filler tag pills on every corner.
- **No fake copy.** Only state features GuardRAG actually ships: offline local indexing, 4-tier privacy policies, PII/credential redaction, grounded citations, Ollama model selection, and access-controlled LAN sharing.
- **No cramped frames.** Keep breathing room around UI panels. Every scene gets **one clear focal point** and **one short idea**.

### Motion Philosophy
- **Easing:** Fast-out, smooth-settle cubic-bezier `cubic-bezier(0.16, 1, 0.3, 1)` (no bouncy cartoons).
- **Camera:** Subtle locked-plane shifts or crisp mask/wipe reveals. Movement comes from **inside the app** (cursor clicks, file drop, index bar filling, tokens streaming, citation drawer opening, share link copying).
- **Transitions:** Clean 10–14 frame cross-dissolves, directional hairline wipes, or match-cuts on shared UI elements (e.g., clicking `Share` transitions directly into the Share modal).
- **Text Discipline:** Max **3–6 words** per headline, max **1 short line** per subline. Clean prose only — no noisy eyebrow tags or numbered badges.

---

## 2. Brand System & Visual Tokens

### Color Palette (Dark-Only Obsidian + Emerald)
| Token | Hex | Usage |
|---|---|---|
| **Canvas (Primary BG)** | `#05070a` / `#060709` | Seamless dark backdrop across every scene |
| **Elevated Surface** | `#0b0c10` / `#0f1117` | App frames, modals, command pills |
| **Hairline Border** | `rgba(255, 255, 255, 0.08)` | Subtle architectural dividers |
| **Brand Emerald** | `#00b91e` | Primary accents, active states, progress bars, CTA |
| **Emerald Highlight** | `#4ade80` | Active icons, soft status highlights |
| **Primary Text** | `#ffffff` / `#f4f4f5` | Headlines & UI labels |
| **Secondary Text** | `#a1a1aa` | Supporting captions & metadata |
| **Muted Text** | `#71717a` | Terminal hints, timestamps, inactive tabs |

### Typography (Self-Hosted in `public/fonts/`)
- **Display & UI:** `Inter` (`400`, `500`, `600`, `700`, `800`)
  - Headlines: `600–700`, tight tracking `-0.03em` to `-0.04em`, line-height `1.05`
  - Body / captions: `400–500`, relaxed contrast `#a1a1aa`
- **Code & Technical:** `JetBrains Mono` (`500`, `600`)
  - Used strictly for CLI install commands (`pip install guard-rag`), policy labels, and LAN URLs.

---

## 3. Synced Assets Inventory (`public/`)

All assets in this folder are synced from the latest app (`guardrag/api/frontend/static/`), root `assets/`, and `website/public/`.

### Brand & Visual Assets (`public/assets/`)
| File | Purpose |
|---|---|
| `logo.png` | GuardRAG brand mark (intro logo reveal, app sidebar header, ending lockup) |
| `wordmark.png` | GuardRAG dark-theme wordmark (intro & ending lockup) |
| `wordmark-light.png` | Light-surface wordmark variant (for alternate overlays/docs) |
| `favicon.png` | Small square app icon |
| `hero-gradient.jpg` | Subtle dark emerald atmospheric backdrop (keep low opacity, static or ultra-slow drift — no zooming) |
| `banner.png` | Wide promotional banner asset |
| `feature-offline.jpg` | 3D visual — Offline / Air-gapped execution |
| `feature-ollama.jpg` | 3D visual — Ollama local model engine |
| `feature-confidentiality.jpg` | 3D visual — Custom confidentiality tiers |
| `feature-lan.jpg` | 3D visual — Local Wi-Fi / LAN sharing |
| `feature-access.jpg` | 3D visual — Client access control |

### Real App Screenshots (`public/screenshots/`)
Use as **reference frames** for pixel-accurate React UI rebuilds or static framed callouts (never raw Ken Burns zooms):
| File | Shows |
|---|---|
| `dashboard-workspace.png` | Document dropzone & local ingestion progress |
| `dashboard-security.png` | Security & Privacy Policy modal (4 tiers + custom profiles) |
| `dashboard-chat.png` | Citation-backed local chat workspace |
| `dashboard-share.png` | Host Sharing & Client Access Control modal |

### Self-Hosted Fonts (`public/fonts/`)
- `inter-latin-{400,500,600,700,800}-normal.woff2`
- `jetbrains-mono-latin-{500,600}-normal.woff2`

---

## 4. Master Script & Scene-by-Scene Storyboard (30s @ 60fps = 1800 frames)

Target format: **1920×1080 (16:9)**, **60fps** (smooth UI cursor & streaming tokens), crisp **H.264 / CRF 16**.

### Scene 1 — Hook / Intro (`0:00 – 0:03.5` | Frames `0 – 210`)
- **Visual:** Clean `#060709` canvas. Subtle emerald atmospheric light (no heavy zooming). `logo.png` fades and settles crisply beside `wordmark.png`. One subtle horizontal hairline draws across beneath.
- **On-Screen Copy:**
  - **Your files. Zero cloud.**
  - Private document AI running completely offline.
- **Transition:** 12-frame cross-dissolve into the live app shell.

### Scene 2 — Upload & Local Indexing (`0:03.5 – 0:09.0` | Frames `210 – 540`)
- **Visual:** Live React app workspace (modeled on `dashboard-workspace.png`). Pointer drags a PDF (`Q4_Security_Audit.pdf`) into the dropzone. Realistic progress bar fills from `0% → 100%` through parsing, sanitization, PII masking, and local FAISS embedding.
- **On-Screen Copy:**
  - **Drop any document.**
  - PDFs, spreadsheets, and slides indexed locally in seconds.
- **Transition:** Match-cut click on the top-left policy pill opens the Security modal.

### Scene 3 — Real-Time Privacy Guardrails (`0:09.0 – 0:15.0` | Frames `540 – 900`)
- **Visual:** Live Security Policy modal (modeled on `dashboard-security.png`). Pointer switches from `Internal` to `Confidential`. Active emerald border glides cleanly to the selected tier. Redaction indicator switches on.
- **On-Screen Copy:**
  - **Control what stays hidden.**
  - Switch privacy tiers with automatic PII and credential redaction.
- **Transition:** Modal closes smoothly with `12-frame` fade into the live chat canvas.

### Scene 4 — Grounded Q&A & Verified Citations (`0:15.0 – 0:21.5` | Frames `900 – 1290`)
- **Visual:** Live chat interface (modeled on `dashboard-chat.png`). User question types naturally character-by-character into the input bar, sends, and a grounded answer streams token-by-token. Inline source citation chips appear and highlight exact page references.
- **On-Screen Copy:**
  - **Ask anything. Verify every source.**
  - Grounded answers from your files with inline citations.
- **Transition:** Pointer clicks `Share` in the top-right header; opens the Sharing modal.

### Scene 5 — Access-Controlled LAN Sharing (`0:21.5 – 0:26.5` | Frames `1290 – 1590`)
- **Visual:** Live Host Sharing modal (modeled on `dashboard-share.png`). Pointer sets access to `Interactive`, policy to `Confidential`, clicks `Generate Share Link`, and a local Wi-Fi URL (`http://192.168.1.x:8000/?share=...`) appears with copy confirmation.
- **On-Screen Copy:**
  - **Share across your office Wi-Fi.**
  - Let teammates chat with access-controlled local links.
- **Transition:** Clean 14-frame fade to black obsidian canvas.

### Scene 6 — Ending / Call to Action (`0:26.5 – 0:30.0` | Frames `1590 – 1800`)
- **Visual:** Centered `logo.png` + `wordmark.png` lockup on `#060709`. Below it, a crisp terminal pill types `pip install guard-rag`. Hold cleanly for 1.5s before ending.
- **On-Screen Copy:**
  - **Private AI, built to stay yours.**
  - `pip install guard-rag`

---

## 5. Audio & Pacing Guide (Optional Sound Design)
- **Bed:** Minimal ambient dark-synth pulse (low volume, no dramatic trailer risers).
- **UI Foley:** Subtle soft mechanical key ticks during typing, single muted click on modal switches, gentle high chime on `100% Indexed` and `Link Copied`.
- **Silence:** Leave a clean breath before the final lockup (`26.2s – 26.5s`).

---

## 6. Project Structure & Compositions

```text
video/
├── public/
│   ├── assets/          # Brand logos, wordmarks, favicon, feature visuals
│   ├── fonts/           # Self-hosted Inter & JetBrains Mono woff2 files
│   └── screenshots/     # Real dashboard screenshots (reference frames)
├── src/
│   ├── index.ts                 # Remotion entry (registerRoot)
│   ├── Root.tsx                 # Registers compositions
│   ├── GuardRAGPromo.tsx        # 1920x1080 full promo composition
│   └── GuardRAGRealtimeApp.tsx  # 1280x720 live simulated React UI walkthrough
├── package.json
├── tsconfig.json
└── README.md
```

### Upgrading `GuardRAGPromo.tsx` to Zero-Zoom Hyperframes
`src/GuardRAGPromo.tsx` currently uses `ShotFrame`/`ArtFrame` zoom transitions on static images. To convert it fully to the zero-zoom master spec above:
1. Replace `ShotFrame` calls with live scene components from `src/GuardRAGRealtimeApp.tsx` (or new 1920×1080 hyperframe UI scenes).
2. Keep `hero-gradient.jpg` static or with ultra-gentle opacity/position drift (`translate3d`), never large `scale` zooms.
3. Keep all copy aligned with **Section 4** (short headlines, no noisy tags).

---

## 7. Run & Render Commands

```powershell
cd "d:\PROJECTS\GUARD RAG\website\video"
npm install
npm run studio
```

In Remotion Studio, preview either composition:
- **`GuardRAGPromo`** — Full 1920×1080 promo composition
- **`GuardRAGDemo`** — Real-time 1280×720 animated app walkthrough (no zoomed screenshots)

### Render MP4 Outputs
```powershell
# Render GuardRAGPromo (1080p)
npm run render

# Render GuardRAGDemo (live UI walkthrough)
npx remotion render src/index.ts GuardRAGDemo out/guardrag-demo.mp4 --crf=16

# Export a preview still frame
npm run still
```


---

## 8. GuardRAGGrand — 61.6 s step-by-step promo (new)

`npm run studio` → composition **`GuardRAGGrand`** (1920×1080, 60 fps, 3696 frames). Render: `npm run render:grand`.

| Scene | Length | What happens |
|---|---|---|
| Hook | 5 s | "Your files. Zero cloud." decrypts in; orbiting-light logo tile |
| 1 Drop | 11 s | File dragged in, dropzone lights up, 4 indexing stages fill to 100% |
| 2 Protect | 9 s | Cursor hovers Public / Confidential / Restricted, selects Internal, Apply Policy |
| 3 Ask | 16 s | Typed question, streamed grounded answer, bold terms highlighted as the cursor points, citations, second question |
| 4 Share | 10 s | Share Session fields hover-highlighted, Generate Link, link copied |
| Features | 7 s | Five feature visuals in orbiting-border cards with cursor spotlight |
| Outro | 6 s | `pip install guard-rag` typed, copy click |

Files: `src/app.tsx` (the dashboard rebuilt as React, coordinates match the real screenshots), `src/fx.tsx` (cursor, click sparks, spotlight card, orbiting border, BlurText, ShinyText, DecryptedText, dot-grid background), `src/GuardRAGGrand.tsx` (scenes, cursor scripts, camera moves, iris and sweep transitions).
Tweak points: `DURS` (scene lengths), `*Path` arrays (cursor choreography), `Cam[]` keys (zoom).
