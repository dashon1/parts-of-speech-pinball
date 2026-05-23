import { useEffect, useRef, useState, useCallback } from 'react';
import { sentences, getPartOfSpeechColor } from './data/sentences';
import './styles/index.css';

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

interface Bumper {
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
  color: string;
  hit: boolean;
  radius: number;
}

interface Flipper {
  x: number;
  y: number;
  width: number;
  height: number;
  angle: number;
  targetAngle: number;
  side: 'left' | 'right';
}

const BOARD_WIDTH = 700;
const BOARD_HEIGHT = 700;
const BALL_RADIUS = 14;
const GRAVITY = 0.4;
const BOUNCE = 0.75;
const FLIPPER_BOUNCE = 1.4;
const LAUNCH_SPEED = 18;

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState({
    ball: { x: BOARD_WIDTH / 2, y: 550, vx: 0, vy: 0, radius: BALL_RADIUS, color: getPartOfSpeechColor('noun') },
    bumpers: [] as Bumper[],
    score: 0,
    combo: 0,
    sentenceIndex: 0,
    activeWordIndex: 0,
    currentSentence: sentences[0],
    isPlaying: false,
    message: 'Press SPACE to launch!',
    lastHitTime: 0,
    lives: 3,
  });

  const animationRef = useRef<number>();
  const gameStateRef = useRef(gameState);
  const keysRef = useRef({ left: false, right: false });
  const flippersRef = useRef<Flipper[]>([]);

  // Keep ref in sync
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  // Initialize bumpers and flippers
  useEffect(() => {
    const bumperRadius = 45;
    const types = ['noun', 'verb', 'adjective', 'adverb'];

    // Diamond pattern bumpers in the middle
    const bumpers: Bumper[] = [
      { x: 350, y: 280, width: bumperRadius * 2, height: bumperRadius * 2, type: 'noun', color: getPartOfSpeechColor('noun'), hit: false, radius: bumperRadius },
      { x: 180, y: 380, width: bumperRadius * 2, height: bumperRadius * 2, type: 'verb', color: getPartOfSpeechColor('verb'), hit: false, radius: bumperRadius },
      { x: 520, y: 380, width: bumperRadius * 2, height: bumperRadius * 2, type: 'verb', color: getPartOfSpeechColor('verb'), hit: false, radius: bumperRadius },
      { x: 260, y: 500, width: bumperRadius * 2, height: bumperRadius * 2, type: 'adjective', color: getPartOfSpeechColor('adjective'), hit: false, radius: bumperRadius },
      { x: 440, y: 500, width: bumperRadius * 2, height: bumperRadius * 2, type: 'adjective', color: getPartOfSpeechColor('adjective'), hit: false, radius: bumperRadius },
      { x: 350, y: 580, width: bumperRadius * 2, height: bumperRadius * 2, type: 'adverb', color: getPartOfSpeechColor('adverb'), hit: false, radius: bumperRadius },
    ];

    // Initialize flippers
    flippersRef.current = [
      { x: 230, y: 650, width: 100, height: 18, angle: 0.4, targetAngle: 0.4, side: 'left' },
      { x: 470, y: 650, width: 100, height: 18, angle: Math.PI - 0.4, targetAngle: Math.PI - 0.4, side: 'right' },
    ];

    setGameState(prev => ({ ...prev, bumpers }));
  }, []);

  const launchBall = useCallback(() => {
    setGameState(prev => {
      if (prev.isPlaying) return prev;

      // Launch upward with slight angle
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
      const speed = LAUNCH_SPEED;

      return {
        ...prev,
        isPlaying: true,
        ball: {
          ...prev.ball,
          x: 350,
          y: 600,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: getPartOfSpeechColor(prev.currentSentence.words[prev.activeWordIndex]?.partOfSpeech || 'noun'),
        },
        message: '',
      };
    });
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        launchBall();
      }
      if (e.code === 'ArrowLeft' || e.code === 'KeyZ') {
        keysRef.current.left = true;
      }
      if (e.code === 'ArrowRight' || e.code === 'KeyM') {
        keysRef.current.right = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyZ') {
        keysRef.current.left = false;
      }
      if (e.code === 'ArrowRight' || e.code === 'KeyM') {
        keysRef.current.right = false;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [launchBall]);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let wordTimer = 0;

    const gameLoop = () => {
      const state = gameStateRef.current;
      let { ball, bumpers, score, combo, activeWordIndex, currentSentence, sentenceIndex, isPlaying, lives } = state;
      let message = state.message;

      // Update flipper angles
      flippersRef.current.forEach(flipper => {
        if (flipper.side === 'left') {
          flipper.targetAngle = keysRef.current.left ? -0.5 : 0.4;
        } else {
          flipper.targetAngle = keysRef.current.right ? Math.PI + 0.5 : Math.PI - 0.4;
        }
        // Smooth flipper movement
        flipper.angle += (flipper.targetAngle - flipper.angle) * 0.4;
      });

      // Word cycling every 4 seconds while playing
      if (isPlaying) {
        wordTimer++;
        if (wordTimer > 240) {
          wordTimer = 0;
          if (activeWordIndex >= currentSentence.words.length - 1) {
            sentenceIndex = (sentenceIndex + 1) % sentences.length;
            currentSentence = sentences[sentenceIndex];
            activeWordIndex = 0;
          } else {
            activeWordIndex++;
          }
        }
      }

      // Physics update
      if (isPlaying) {
        // Apply gravity
        ball.vy += GRAVITY;

        // Apply friction
        ball.vx *= 0.999;
        ball.vy *= 0.999;

        // Speed limit
        const maxSpeed = 20;
        const speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
        if (speed > maxSpeed) {
          ball.vx = (ball.vx / speed) * maxSpeed;
          ball.vy = (ball.vy / speed) * maxSpeed;
        }

        // Move ball
        ball.x += ball.vx;
        ball.y += ball.vy;

        // Wall collisions
        if (ball.x - ball.radius < 0) {
          ball.x = ball.radius;
          ball.vx = -ball.vx * BOUNCE;
        }
        if (ball.x + ball.radius > BOARD_WIDTH) {
          ball.x = BOARD_WIDTH - ball.radius;
          ball.vx = -ball.vx * BOUNCE;
        }
        if (ball.y - ball.radius < 0) {
          ball.y = ball.radius;
          ball.vy = -ball.vy * BOUNCE;
        }

        // Side rails (angled to guide ball)
        if (ball.x < 60 && ball.y > 200 && ball.y < 620) {
          ball.x = 60 + ball.radius;
          ball.vx = Math.abs(ball.vx) * BOUNCE * 0.5;
          ball.vy -= 1;
        }
        if (ball.x > BOARD_WIDTH - 60 && ball.y > 200 && ball.y < 620) {
          ball.x = BOARD_WIDTH - 60 - ball.radius;
          ball.vx = -Math.abs(ball.vx) * BOUNCE * 0.5;
          ball.vy -= 1;
        }

        // Ball fell off bottom - lose a life
        if (ball.y > BOARD_HEIGHT + 50) {
          lives--;
          if (lives <= 0) {
            ball = { x: BOARD_WIDTH / 2, y: 550, vx: 0, vy: 0, radius: BALL_RADIUS, color: getPartOfSpeechColor('noun') };
            isPlaying = false;
            combo = 0;
            lives = 3;
            message = 'GAME OVER! Press SPACE to restart';
          } else {
            message = `${lives} ${lives === 1 ? 'life' : 'lives'} left! Press SPACE`;
          }
        }

        // Bumper collisions (circular bumpers)
        const currentWord = currentSentence.words[activeWordIndex];
        const activePOS = currentWord?.partOfSpeech || 'noun';

        bumpers = bumpers.map(b => ({ ...b, hit: false }));

        for (const bumper of bumpers) {
          const dx = ball.x - (bumper.x + bumper.width / 2);
          const dy = ball.y - (bumper.y + bumper.height / 2);
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = bumper.radius + ball.radius;

          if (dist < minDist) {
            // Bounce away from bumper
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;

            ball.x += nx * overlap;
            ball.y += ny * overlap;

            // Reflect velocity
            const dot = ball.vx * nx + ball.vy * ny;
            ball.vx = (ball.vx - 2 * dot * nx) * 1.2;
            ball.vy = (ball.vy - 2 * dot * ny) * 1.2;

            // Add some bounce boost
            ball.vy -= 5;
            ball.vx += (Math.random() - 0.5) * 3;

            // Scoring
            if (bumper.type === activePOS) {
              const points = 100 * (combo + 1);
              score += points;
              combo++;
              message = `+${points} COMBO x${combo}!`;
            } else {
              score = Math.max(0, score - 25);
              combo = 0;
              message = `-25 Wrong bumper!`;
            }

            // Advance word
            if (activeWordIndex >= currentSentence.words.length - 1) {
              sentenceIndex = (sentenceIndex + 1) % sentences.length;
              currentSentence = sentences[sentenceIndex];
              activeWordIndex = 0;
            } else {
              activeWordIndex++;
            }

            // Update ball color
            ball.color = bumper.color;
            bumper.hit = true;
          }
        }

        // Flipper collisions
        flippersRef.current.forEach(flipper => {
          // Simple flipper collision using rotated rectangle
          const flipperCenterX = flipper.x + flipper.width / 2;
          const flipperCenterY = flipper.y;

          const cos = Math.cos(flipper.angle);
          const sin = Math.sin(flipper.angle);

          // Transform ball position to flipper's local space
          const localX = (ball.x - flipperCenterX) * cos + (ball.y - flipperCenterY) * sin;
          const localY = -(ball.x - flipperCenterX) * sin + (ball.y - flipperCenterY) * cos;

          // Check if ball is in flipper area
          if (localX > -flipper.width / 2 && localX < flipper.width / 2 &&
              localY > -flipper.height && localY < flipper.height / 2) {

            // Push ball out
            const pushDir = flipper.side === 'left' ? 1 : -1;
            ball.y = flipper.y - ball.radius - 5;

            // Add flipper velocity
            const isFlipping = flipper.side === 'left' ? keysRef.current.left : keysRef.current.right;
            const flipStrength = isFlipping ? FLIPPER_BOUNCE : BOUNCE * 0.5;

            ball.vy = -Math.abs(ball.vy) * flipStrength - 8;
            ball.vx += pushDir * (isFlipping ? 8 : 3);
          }
        });
      }

      // Draw everything
      ctx.fillStyle = '#0a0a14';
      ctx.fillRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);

      // Draw playfield border
      ctx.strokeStyle = '#1a1a2e';
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, BOARD_WIDTH - 40, BOARD_HEIGHT - 40);

      // Draw guide rails
      ctx.fillStyle = '#1a1a2e';
      ctx.beginPath();
      ctx.moveTo(0, 200);
      ctx.lineTo(50, 200);
      ctx.lineTo(50, 650);
      ctx.lineTo(0, 680);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(BOARD_WIDTH, 200);
      ctx.lineTo(BOARD_WIDTH - 50, 200);
      ctx.lineTo(BOARD_WIDTH - 50, 650);
      ctx.lineTo(BOARD_WIDTH, 680);
      ctx.closePath();
      ctx.fill();

      // Draw bumpers
      const currentWord = currentSentence.words[activeWordIndex];
      const activePOS = currentWord?.partOfSpeech || 'noun';

      bumpers.forEach(bumper => {
        const isActive = bumper.type === activePOS;
        const centerX = bumper.x + bumper.width / 2;
        const centerY = bumper.y + bumper.height / 2;

        // Glow effect for active bumper
        if (isActive) {
          ctx.shadowColor = bumper.color;
          ctx.shadowBlur = 30;
        }

        // Outer ring
        ctx.fillStyle = bumper.hit ? '#fff' : bumper.color;
        ctx.beginPath();
        ctx.arc(centerX, centerY, bumper.radius, 0, Math.PI * 2);
        ctx.fill();

        // Inner circle
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#0a0a14';
        ctx.beginPath();
        ctx.arc(centerX, centerY, bumper.radius - 8, 0, Math.PI * 2);
        ctx.fill();

        // Label
        ctx.fillStyle = bumper.color;
        ctx.font = 'bold 12px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(bumper.type.substring(0, 3).toUpperCase(), centerX, centerY);

        if (isActive) {
          ctx.strokeStyle = bumper.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(centerX, centerY, bumper.radius + 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // Draw flippers
      flippersRef.current.forEach(flipper => {
        ctx.save();
        ctx.translate(flipper.x + flipper.width / 2, flipper.y);
        ctx.rotate(flipper.angle);

        ctx.fillStyle = '#e94560';
        ctx.shadowColor = '#e94560';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(-flipper.width / 2, -flipper.height / 2, flipper.width, flipper.height, 9);
        ctx.fill();

        ctx.restore();
      });

      // Draw ball
      const ballColor = ball.color;

      // Ball glow
      ctx.shadowColor = ballColor;
      ctx.shadowBlur = 20;
      ctx.fillStyle = ballColor;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fill();

      // Ball highlight
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.arc(ball.x - 4, ball.y - 4, ball.radius * 0.35, 0, Math.PI * 2);
      ctx.fill();

      // Update state
      setGameState({
        ball,
        bumpers,
        score,
        combo,
        sentenceIndex,
        activeWordIndex,
        currentSentence,
        isPlaying,
        message: message || '',
        lastHitTime: Date.now(),
        lives,
      });

      animationRef.current = requestAnimationFrame(gameLoop);
    };

    animationRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const currentWord = gameState.currentSentence.words[gameState.activeWordIndex];

  return (
    <div className="app">
      <div className="game-container">
        <h1 className="game-title">PARTS OF SPEECH PINBALL</h1>

        {/* Score */}
        <div className="score-bar">
          <div className="score-section">
            <span className="score-label">SCORE</span>
            <span className="score-value">{gameState.score.toString().padStart(5, '0')}</span>
          </div>
          <div className="combo-section">
            {gameState.combo > 1 && (
              <span className="combo-badge">x{gameState.combo} COMBO</span>
            )}
          </div>
          <div className="lives-section">
            {Array.from({ length: gameState.lives }).map((_, i) => (
              <span key={i} className="life">●</span>
            ))}
          </div>
          <div className="pos-indicator" style={{
            backgroundColor: `${getPartOfSpeechColor(currentWord?.partOfSpeech || 'noun')}20`,
            borderColor: getPartOfSpeechColor(currentWord?.partOfSpeech || 'noun'),
            color: getPartOfSpeechColor(currentWord?.partOfSpeech || 'noun')
          }}>
            {currentWord?.partOfSpeech?.toUpperCase()}
          </div>
        </div>

        {/* Sentence Display */}
        <div className="sentence-box">
          {gameState.currentSentence.words.map((word, idx) => (
            <span
              key={idx}
              className={`word ${idx === gameState.activeWordIndex ? 'active' : ''} ${idx < gameState.activeWordIndex ? 'completed' : ''}`}
              style={{
                color: idx === gameState.activeWordIndex
                  ? getPartOfSpeechColor(word.partOfSpeech)
                  : idx < gameState.activeWordIndex
                    ? 'rgba(255,255,255,0.3)'
                    : '#fff'
              }}
            >
              {word.text}
            </span>
          ))}
        </div>

        {/* Canvas Game Board */}
        <div className="canvas-wrapper">
          <canvas
            ref={canvasRef}
            width={BOARD_WIDTH}
            height={BOARD_HEIGHT}
            className="game-canvas"
          />

          {/* Message overlay */}
          {gameState.message && (
            <div className="message-overlay">
              {gameState.message}
            </div>
          )}
        </div>

        {/* Launch Button */}
        <button
          className="launch-btn"
          onClick={launchBall}
          style={{
            backgroundColor: getPartOfSpeechColor(currentWord?.partOfSpeech || 'noun'),
            boxShadow: `0 0 20px ${getPartOfSpeechColor(currentWord?.partOfSpeech || 'noun')}`
          }}
        >
          LAUNCH
        </button>

        {/* Instructions */}
        <div className="instructions">
          <p>Hit the bumper matching the highlighted word's part of speech!</p>
          <p className="hint">
            <strong>SPACE</strong> = Launch | <strong>←/Z</strong> = Left Flipper | <strong>→/M</strong> = Right Flipper
          </p>
        </div>

        {/* Color Legend */}
        <div className="legend">
          <span style={{ color: '#ff6b6b' }}>● NOUN</span>
          <span style={{ color: '#4ecdc4' }}>● VERB</span>
          <span style={{ color: '#ffe66d' }}>● ADJECTIVE</span>
          <span style={{ color: '#95e1d3' }}>● ADVERB</span>
        </div>
      </div>
    </div>
  );
}