import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play } from 'lucide-react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED } from '../constants';

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    setIsPaused(true);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collision with walls
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood, isGameOver, isPaused]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': case 's': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': case 'a': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': case 'd': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    const speed = Math.max(MIN_SPEED, INITIAL_SPEED - (score / 10) * 2);
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver, score]);

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between w-full max-w-[400px] mb-2 px-2">
        <div className="flex items-center gap-2">
          <Trophy className="text-[#39ff14] w-5 h-5 glitch-box" />
          <span className="font-mono text-xl neon-text-cyan">{score.toString().padStart(5, '0')}</span>
        </div>
        <div className="text-white/50 text-xs font-mono flex items-center gap-4 uppercase glitch-box">
          <span>PAUSE: SPACE</span>
          <span>ARROWS: MOVE</span>
        </div>
      </div>

      <div className="relative glass-panel p-2 overflow-hidden" 
           style={{ width: 'min(90vw, 400px)', height: 'min(90vw, 400px)' }}>
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20" 
             style={{ 
               backgroundImage: 'linear-gradient(#00f2ff 1px, transparent 1px), linear-gradient(90deg, #00f2ff 1px, transparent 1px)',
               backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%`
             }} 
        />
        
        {/* Game Canvas Simulation with Divs */}
        <div className="relative w-full h-full">
          {snake.map((segment, i) => (
            <div
              key={i}
              className="absolute bg-[#00f2ff]"
              style={{
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`,
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                backgroundColor: i === 0 ? '#00f2ff' : '#00a3ab',
                boxShadow: i === 0 ? '0 0 10px #00f2ff' : 'none',
                zIndex: snake.length - i,
                border: '1px solid #000'
              }}
            />
          ))}
          
          <motion.div
            className="absolute bg-[#ff00ff]"
            animate={{
              opacity: [1, 0.5, 1],
            }}
            transition={{ repeat: Infinity, duration: 0.2 }}
            style={{
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              boxShadow: '0 0 15px #ff00ff',
              border: '1px solid #000'
            }}
          />

          <AnimatePresence>
            {(isGameOver || isPaused) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-50 p-4 border-4 border-[#ff00ff] border-double"
              >
                {isGameOver ? (
                  <>
                    <h2 className="text-4xl font-bold mb-4 font-mono uppercase glitch-text" data-text="CRASHED">CRASHED</h2>
                    <button
                      onClick={resetGame}
                      className="flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-[#ff00ff] text-[#ff00ff] font-bold hover:bg-[#ff00ff] hover:text-black transition-colors font-mono uppercase glitch-box"
                    >
                      <RefreshCw className="w-5 h-5" /> REBOOT
                    </button>
                    <p className="mt-4 text-[#ff00ff] font-mono text-xs text-center">ERR_COLLISION_DETECTED</p>
                  </>
                ) : (
                  <>
                    <h2 className="text-4xl font-bold mb-4 font-mono uppercase glitch-text" data-text="STANDBY">STANDBY</h2>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-[#00f2ff] text-[#00f2ff] font-bold hover:bg-[#00f2ff] hover:text-black transition-colors font-mono uppercase glitch-box"
                    >
                      <Play className="w-5 h-5" /> INITIALIZE
                    </button>
                    <p className="mt-4 text-[#00f2ff] font-mono text-xs text-center uppercase">Awaiting Command Input...</p>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
