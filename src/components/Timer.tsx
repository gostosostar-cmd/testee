import { useState, useEffect } from 'react';

interface TimerProps {
  initialMinutes?: number;
}

export default function Timer({ initialMinutes = 15 }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const saved = localStorage.getItem('timer_end');
    if (saved) {
      const endTime = parseInt(saved);
      const remaining = Math.max(0, endTime - Date.now());
      return Math.floor(remaining / 1000);
    }
    const endTime = Date.now() + initialMinutes * 60 * 1000;
    localStorage.setItem('timer_end', endTime.toString());
    return initialMinutes * 60;
  });

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex items-center gap-2 bg-red-600/20 border border-red-600 rounded-lg px-4 py-2">
      <span className="text-red-400 text-sm font-medium">Oferta expira em:</span>
      <div className="flex gap-1 font-mono text-xl font-bold text-red-500">
        <span className="bg-black/50 px-2 py-1 rounded">{String(minutes).padStart(2, '0')}</span>
        <span>:</span>
        <span className="bg-black/50 px-2 py-1 rounded">{String(seconds).padStart(2, '0')}</span>
      </div>
    </div>
  );
}
