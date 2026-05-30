# Parts of Speech Pinball

**An arcade pinball game that makes grammar stick — for Grades 2–6.**

Parts of Speech Pinball is a fully playable browser-based pinball game where learning grammar isn't a side effect — it's the gameplay. Players launch a ball, flip to aim, and score points by hitting bumpers that match the part of speech of the highlighted word in a real sentence displayed above the board.

---

## What It Does

A sentence is displayed at the top of the screen with one word highlighted. Each word cycles every 4 seconds, and its part of speech (noun, verb, adjective, or adverb) determines which bumper on the board scores points.

- **Hit the right bumper** — earn points and build a combo multiplier
- **Hit the wrong bumper** — lose 25 points and reset your combo
- **3 lives** — ball falls through the gap, you lose a life

The game advances through a library of real sentences, cycling words automatically so players encounter dozens of grammar examples per session.

---

## Features

- **Full pinball physics** — real gravity, wall bounces, flipper momentum, speed limits
- **Color-coded bumpers**: Noun (red), Verb (teal), Adjective (yellow), Adverb (mint)
- **Live sentence display** — word highlighting cycles in real time during play
- **Combo multiplier** — chain correct hits to multiply your score (x2, x3, x4...)
- **3-life system** with game over and restart flow
- **Keyboard controls**: Space = launch, Left/Z = left flipper, Right/M = right flipper
- **On-screen launch button** for touch devices
- **Glow effects** — active target bumper pulses so players always know what to aim for
- **No login required** — instant play in any browser

---

## Grammar Content

The game teaches and reinforces four core parts of speech:

| Part of Speech | Color | Example |
|----------------|-------|---------|
| Noun | Red | "The **dog** ran fast" |
| Verb | Teal | "The dog **ran** fast" |
| Adjective | Yellow | "The **fast** dog ran" |
| Adverb | Mint | "The dog ran **quickly**" |

Sentences are drawn from a curated dataset of age-appropriate examples covering a wide range of topics. Each game session cycles through multiple sentences automatically.

---

## Grade Level & Curriculum Fit

- **Grades:** 2–6 (Ages 7–12)
- **Subject:** English Language Arts — Grammar, Parts of Speech
- **Standards alignment:**
  - CCSS.ELA-LITERACY.L.2.1 — Demonstrate command of grammar conventions
  - CCSS.ELA-LITERACY.L.3.1 — Explain the function of nouns, verbs, adjectives, and adverbs
  - CCSS.ELA-LITERACY.L.4.1 — Use relative pronouns and adverbs

---

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm

### Install & Run
```bash
pnpm install
pnpm dev
```

### Build for Production
```bash
pnpm build
```
Output goes to `dist/`.

---

## Controls

| Key | Action |
|-----|--------|
| Space | Launch ball |
| Left Arrow / Z | Left flipper |
| Right Arrow / M | Right flipper |
| On-screen LAUNCH button | Launch (touch/click) |

---

## Tech Stack

- **React 18** + TypeScript
- **Vite** build tool
- **HTML5 Canvas** — custom 2D physics engine (gravity, bounce, flipper collision)
- No backend, no dependencies beyond React — runs fully client-side

---

## Pricing

| License | Price | Who It's For |
|---------|-------|-------------|
| Single User | $9 | One child at home |
| Classroom License | $19 | Up to 35 students |
| School License | $49 | Unlimited classrooms, school-wide |

---

## License

Copyright © 2026 AI Microtech Link. All rights reserved.
