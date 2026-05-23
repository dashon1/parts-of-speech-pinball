# Parts-of-Speech Pinball - Design Specification

## 1. Concept & Vision

An educational pinball game that makes learning parts of speech fun and interactive. Players launch a pinball into bumpers labeled Noun, Verb, Adjective, and Adverb while a sentence scrolls across the screen. The ball dynamically changes color based on the currently highlighted word's part of speech, creating a visually engaging learning experience where players must quickly identify and hit the matching bumper.

**Mood:** Playful arcade aesthetic with educational undertones—think retro arcade meets modern classroom.

## 2. Design Language

### Aesthetic Direction
Retro arcade machine with neon accents and a dark backdrop, reminiscent of classic 80s arcade games but with modern polish. The game should feel exciting and gamified while clearly communicating educational content.

### Color Palette
- **Background:** #0f0f1a (deep space black)
- **Primary (Noun):** #ff6b6b (coral red)
- **Secondary (Verb):** #4ecdc4 (teal cyan)
- **Accent 1 (Adjective):** #ffe66d (warm yellow)
- **Accent 2 (Adverb):** #95e1d3 (mint green)
- **Text Primary:** #ffffff
- **Text Secondary:** #a0a0b0
- **Glow Effects:** Use matching colors with blur/opacity for neon effect

### Typography
- **Primary Font:** 'Orbitron', sans-serif (futuristic arcade feel)
- **Body Font:** 'Inter', sans-serif (clean readability)
- **Sizes:** Title 48px, Score 32px, Labels 24px, Body 16px

### Spatial System
- Game board centered with ample padding
- Bumpers arranged in a grid pattern (2x2)
- Score and sentence display at top
- Launch area at bottom

### Motion Philosophy
- Ball physics: smooth with gravity and bounce
- Bumper hit: scale pulse + glow intensification
- Word highlight: smooth color transition
- Score updates: pop animation with scale

### Visual Assets
- Custom SVG bumpers with neon glow borders
- Particle effects on collision
- Animated ball with trailing glow
- SVG icons for parts of speech labels

## 3. Layout & Structure

### Game Board Layout
```
┌─────────────────────────────────┐
│  SCORE: 000    LEVEL: 1         │
│  ═══════════════════════════   │
│  "The quick brown fox jumps    │
│         →  jupiter  ←          │
├─────────────────────────────────┤
│                                 │
│   [ NOUN ]      [ VERB ]        │
│                                 │
│          ○ (ball)              │
│                                 │
│   [ADJ]       [ ADVERB ]        │
│                                 │
├─────────────────────────────────┤
│      ▲ LAUNCHER ▲              │
│   [SPACE to launch]             │
└─────────────────────────────────┘
```

### Responsive Strategy
- Desktop: Full-size board (800x600)
- Tablet: Scaled to 90% viewport width
- Mobile: Portrait mode with scaled board

## 4. Features & Interactions

### Core Gameplay
1. **Ball Launch:** Press SPACE or click LAUNCH button to fire ball upward with randomized angle
2. **Active Sentence:** Display rotating sentences; current word highlighted with pulsing glow
3. **Ball Color:** Ball background color matches current word's part of speech
4. **Bumper Collision:** Ball bounces off bumpers; correct match = +100 points, wrong = -25 points
5. **Gravity:** Ball falls naturally, bounces off walls and paddles
6. **Scoring:** Points for correct matches, combos for consecutive correct hits

### Word Highlighting
- Words cycle every 3 seconds or when ball hits a bumper
- Active word has pulsing underline and glow
- Ball color transitions smoothly (300ms) when word changes

### Collision Feedback
- **Correct Match:** Bumper flashes brightly, "+100" appears, combo counter increments
- **Wrong Match:** Screen shake, "-25" appears in red, combo resets
- **Neutral Hit:** Standard bounce, no score change

### Game States
- **Ready:** Ball in launcher, waiting for input
- **Playing:** Ball in motion, active gameplay
- **Round Complete:** All words identified, show summary
- **Game Over:** Ball falls below screen, option to restart

### Edge Cases
- Ball stuck: Auto-nudge after 5 seconds of no movement
- Rapid hits: Debounce scoring (500ms cooldown)
- Window resize: Reposition ball proportionally

## 5. Component Inventory

### Bumper Component
- **Default:** Neon border glow, solid fill, label centered
- **Hover:** N/A (not interactive via mouse)
- **Active Match:** Bright pulse animation, intensified glow
- **Hit Feedback:** Scale to 1.1x, color flash, particle burst

### Ball Component
- **Default:** Circular, current part-of-speech color, subtle glow
- **Moving:** Motion trail effect (3 fading circles)
- **Scoring:** Golden sparkles on correct hit

### Sentence Display
- **Container:** Semi-transparent dark background with border
- **Words:** Inline display with spacing
- **Active Word:** Underline + pulsing glow + scale 1.05x
- **Completed Words:** Checkmark indicator, dimmed color

### Score Display
- **Score:** Large number with leading zeros, pop on change
- **Combo:** "x3 COMBO!" with fire effect when >2
- **Level:** Progress indicator

### Launcher
- **Default:** Arrow pointing up with "PRESS SPACE" text
- **Ready:** Pulsing animation indicating available action
- **Launching:** Brief recoil animation

## 6. Technical Approach

### Framework
- React 18 with Vite
- TypeScript for type safety
- CSS Modules for scoped styling

### Physics Engine
- Custom 2D physics simulation
- Gravity constant: 0.5 px/frame²
- Velocity decay on bounce: 0.8x
- Bumper bounce multiplier: 1.2x

### Collision Detection
- Circle-to-rectangle intersection for bumpers
- Point-in-polygon for boundaries
- Velocity reflection with energy transfer

### State Management
- React useState/useReducer for game state
- requestAnimationFrame for game loop
- useCallback for event handlers

### Animation
- CSS transitions for UI elements
- Canvas or DOM for ball rendering
- CSS keyframes for repeating animations

### Data Model
```typescript
interface Word {
  text: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb';
}

interface Sentence {
  words: Word[];
  activeIndex: number;
}

interface GameState {
  ball: { x: number; y: number; vx: number; vy: number };
  score: number;
  combo: number;
  level: number;
  currentSentence: Sentence;
  isPlaying: boolean;
}
```

### Sentence Database
- 20+ pre-defined sentences with varied parts of speech
- Balanced distribution of word types
- Progressive difficulty (simple to complex sentences)