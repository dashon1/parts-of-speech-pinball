import { Ball, Bumper } from '../types';
import { getPartOfSpeechColor } from '../data/sentences';

export const GRAVITY = 0.4;
export const FRICTION = 0.999;
export const BOUNCE_DAMPING = 0.85;
export const BALL_RADIUS = 15;

export const createInitialBall = (x: number, y: number, partOfSpeech: string = 'noun'): Ball => ({
  x,
  y,
  vx: 0,
  vy: 0,
  radius: BALL_RADIUS,
  color: getPartOfSpeechColor(partOfSpeech)
});

export const launchBall = (ball: Ball, angle: number = -Math.PI / 2): Ball => {
  const speed = 18;
  return {
    ...ball,
    vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3,
    vy: Math.sin(angle) * speed
  };
};

export const updateBallPhysics = (ball: Ball): Ball => {
  // Apply friction
  let newVx = ball.vx * FRICTION;
  let newVy = ball.vy * 0.995; // Less friction on vertical

  // Apply gravity
  newVy = newVy + GRAVITY;

  return {
    ...ball,
    x: ball.x + newVx,
    y: ball.y + newVy,
    vx: newVx,
    vy: newVy
  };
};

export const checkWallCollision = (
  ball: Ball,
  width: number,
  height: number
): Ball => {
  let newBall = { ...ball };
  let bounced = false;

  // Left wall
  if (ball.x - ball.radius < 0) {
    newBall.x = ball.radius + 2;
    newBall.vx = -ball.vx * BOUNCE_DAMPING;
    bounced = true;
  }

  // Right wall
  if (ball.x + ball.radius > width) {
    newBall.x = width - ball.radius - 2;
    newBall.vx = -ball.vx * BOUNCE_DAMPING;
    bounced = true;
  }

  // Top wall
  if (ball.y - ball.radius < 0) {
    newBall.y = ball.radius + 2;
    newBall.vy = -ball.vy * BOUNCE_DAMPING;
    bounced = true;
  }

  // Bottom - wrap around to top instead of stopping
  if (ball.y + ball.radius > height + 50) {
    // Reset ball position to top, keep some momentum
    newBall.y = 50;
    newBall.vy = -Math.abs(ball.vy) * 0.5; // Give it a small upward velocity
    newBall.vx = ball.vx * 0.8;
  }

  return newBall;
};

export interface BumperCollisionResult {
  ball: Ball;
  collidedBumperId: string | null;
  isCorrectMatch: boolean;
}

export const checkBumperCollision = (
  ball: Ball,
  bumpers: Bumper[],
  activePartOfSpeech: string
): BumperCollisionResult => {
  for (const bumper of bumpers) {
    // Check if ball center is inside bumper
    if (ball.x > bumper.x && ball.x < bumper.x + bumper.width &&
        ball.y > bumper.y && ball.y < bumper.y + bumper.height) {

      // Determine which side was hit and bounce accordingly
      const centerX = bumper.x + bumper.width / 2;
      const centerY = bumper.y + bumper.height / 2;
      const dx = ball.x - centerX;
      const dy = ball.y - centerY;

      let newVx = ball.vx;
      let newVy = ball.vy;

      // Bounce off based on which edge is closer
      if (Math.abs(dx) > Math.abs(dy)) {
        newVx = -ball.vx * 1.05; // Flip horizontal
        newVx = dx > 0 ? Math.abs(newVx) : -Math.abs(newVx);
      } else {
        newVy = -ball.vy * 1.05; // Flip vertical
        newVy = dy > 0 ? Math.abs(newVy) : -Math.abs(newVy);
      }

      const isCorrectMatch = bumper.type === activePartOfSpeech;

      return {
        ball: {
          ...ball,
          x: ball.x + newVx * 0.5,
          y: ball.y + newVy * 0.5,
          vx: newVx,
          vy: newVy,
          color: bumper.color
        },
        collidedBumperId: bumper.id,
        isCorrectMatch
      };
    }
  }

  return { ball, collidedBumperId: null, isCorrectMatch: false };
};