'use client';

import { useState, useEffect, useRef } from 'react';

// 1 & 2. useCounter Hook
function useCounter(delay: number = 1000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCount(c => c + 1), delay);
    return () => clearInterval(id);
  }, [delay]);

  return count;
}

// 3. useInterval Hook
function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

// 5. useDelayedValue Hook
function useDelayedValue<T>(value: T, delay: number): T {
  const [delayedValue, setDelayedValue] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDelayedValue(value), delay);
    return () => clearTimeout(timeout);
  }, [value, delay]);

  return delayedValue;
}

// Main App
export default function CustomHooks() {
  const [delay, setDelay] = useState(1000);
  const count = useCounter(delay);

  // Background color change every 2 seconds
  useInterval(() => {
    const colors = ['#f0f9ff', '#e0f2fe', '#dbeafe', '#bae6fd', '#c7d2fe'];
    document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  }, 2000);

  // Staggered mouse movement
  const pos1 = usePointerPosition();
  const pos2 = useDelayedValue(pos1, 80);
  const pos3 = useDelayedValue(pos2, 160);
  const pos4 = useDelayedValue(pos3, 100);
  const pos5 = useDelayedValue(pos4, 120);

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-16 text-indigo-600">Custom Hooks</h1>

        <div className="space-y-16">
          <div className="challenge">
            <h2>1 & 2. useCounter Hook</h2>
            <p className="text-6xl font-bold text-center my-8">Count: {count}</p>
            <label className="block text-center">
              Delay: {delay} ms
              <input 
                type="range" 
                min="100" 
                max="2000" 
                step="100"
                value={delay} 
                onChange={e => setDelay(Number(e.target.value))} 
                className="w-full mt-3 accent-indigo-600"
              />
            </label>
          </div>

          <div className="challenge">
            <h2>3 & 4. useInterval Hook</h2>
            <p className="text-center text-lg">Background color changes every 2 seconds</p>
          </div>

          <div className="challenge">
            <h2>5. Staggered Movement</h2>
            <div className="relative w-[700px] h-[420px] border-4 border-gray-400 bg-white mx-auto rounded-3xl overflow-hidden">
              <Dot position={pos1} opacity={1} />
              <Dot position={pos2} opacity={0.85} />
              <Dot position={pos3} opacity={0.7} />
              <Dot position={pos4} opacity={0.55} />
              <Dot position={pos5} opacity={0.4} />
            </div>
            <p className="text-center mt-6 text-gray-600">Move your mouse inside the box</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dot({ position, opacity }: { position: {x:number, y:number}, opacity: number }) {
  return (
    <div
      className="absolute w-12 h-12 rounded-full shadow-2xl"
      style={{
        left: position.x - 24,
        top: position.y - 24,
        opacity,
        background: 'linear-gradient(135deg, #ec4899, #a855f7)',
      }}
    />
  );
}

function usePointerPosition() {
  const [position, setPosition] = useState({ x: 300, y: 200 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return position;
}