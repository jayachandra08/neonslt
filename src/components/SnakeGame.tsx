import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [isPaused, setIsPaused] = useState(true);

  const gameLoopRef = useRef<number | null>(null);
  const directionRef = useRef<Point>({ x: 0, y: -1 });

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection({ x: 0, y: -1 });
    directionRef.current = { x: 0, y: -1 };
    setIsGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setIsPaused(true);
    onScoreUpdate(0);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake(prevSnake => {
      const newHead = {
        x: (prevSnake[0].x + directionRef.current.x + GRID_SIZE) % GRID_SIZE,
        y: (prevSnake[0].y + directionRef.current.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check collision with food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          onScoreUpdate(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(50, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, isGameOver, isPaused, generateFood, onScoreUpdate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (directionRef.current.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (directionRef.current.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (directionRef.current.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (directionRef.current.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Sync direction state with ref to avoid closure issues in moveSnake
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = window.setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) window.clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) window.clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, speed, isPaused, isGameOver]);

  return (
    <div className="relative flex flex-col items-center w-full aspect-square">
      <div 
        className="relative bg-black border border-white/20 w-full h-full overflow-hidden"
        style={{ 
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Scanlines Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10 scanlines opacity-30"></div>

        {/* Snake rendering */}
        {snake.map((segment, i) => (
          <div
            key={`${i}-${segment.x}-${segment.y}`}
            className="absolute border border-black"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(segment.x * 100) / GRID_SIZE}%`,
              top: `${(segment.y * 100) / GRID_SIZE}%`,
              backgroundColor: i === 0 ? 'var(--color-green-glow)' : 'rgba(0, 255, 0, 0.4)',
              boxShadow: i === 0 ? '0 0 10px var(--color-green-glow)' : 'none',
              zIndex: i === 0 ? 10 : 5
            }}
          />
        ))}

        {/* Food rendering */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="absolute border border-black shadow-[0_0_15px_#f0f]"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food.x * 100) / GRID_SIZE}%`,
            top: `${(food.y * 100) / GRID_SIZE}%`,
            backgroundColor: 'var(--color-magenta-glow)',
            zIndex: 8
          }}
        />

        {/* Grid lines (Industrial) */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
           <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%` }}></div>
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {isPaused && !isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            >
              <button 
                onClick={() => setIsPaused(false)}
                className="px-12 py-4 bg-white text-black font-black italic text-xl tracking-tighter uppercase transform -skew-x-12 hover:scale-105 transition-all"
              >
                ENGAGE_SIMULATION
              </button>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md"
            >
              <h2 className="text-6xl font-black italic text-magenta-glow neon-drop-magenta mb-2 transform -skew-x-12">SYSTEM_CRITICAL</h2>
              <p className="text-xl text-white/50 mb-8 font-mono tracking-tighter uppercase">SCORE_RESULT: {score}</p>
              <button 
                onClick={resetGame}
                className="px-12 py-4 bg-cyan-glow text-black font-black italic text-xl tracking-tighter uppercase transform -skew-x-12 hover:scale-105 transition-all"
              >
                REBOOT_SYSTEM
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 flex justify-between w-full text-[10px] font-mono text-gray-600 font-bold tracking-widest leading-none">
        <span>INPUT: ARROW_KEYS</span>
        <span className="text-cyan-glow animate-pulse underline select-none">READY_FOR_COMMANDS</span>
        <span>SPACE_TO_PAUSE</span>
      </div>
    </div>
  );
}

