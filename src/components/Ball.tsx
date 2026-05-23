import { Ball as BallType } from '../types';

interface BallProps {
  ball: BallType;
  trail?: boolean;
}

const Ball: React.FC<BallProps> = ({ ball, trail = true }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: ball.x,
        top: ball.y,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    >
      {/* Ball trail */}
      {trail && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transform: 'translate(-50%, -50%)',
            width: ball.radius * 2.5,
            height: ball.radius * 2.5,
            borderRadius: '50%',
            backgroundColor: ball.color,
            opacity: 0.3,
            filter: 'blur(6px)',
          }}
        />
      )}

      {/* Main ball */}
      <div
        style={{
          width: ball.radius * 2,
          height: ball.radius * 2,
          borderRadius: '50%',
          backgroundColor: ball.color,
          boxShadow: `0 0 15px ${ball.color}, 0 0 30px ${ball.color}, inset 0 0 10px rgba(255,255,255,0.3)`,
          transition: 'background-color 0.3s ease',
          border: '2px solid rgba(255,255,255,0.5)',
        }}
      />
    </div>
  );
};

export default Ball;