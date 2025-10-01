import { useState, useEffect, useRef } from 'react';

interface UseTimerProps {
  duration: number;
  onExpire?: () => void;
  autoStart?: boolean;
}

export const useTimer = ({ duration, onExpire, autoStart = false }: UseTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Start timer
  const start = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  // Pause timer
  const pause = () => {
    setIsPaused(true);
    setIsRunning(false);
  };

  // Resume timer
  const resume = () => {
    setIsPaused(false);
    setIsRunning(true);
  };

  // Reset timer
  const reset = () => {
    setTimeLeft(duration);
    setIsRunning(false);
    setIsPaused(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  // Stop timer
  const stop = () => {
    setIsRunning(false);
    setIsPaused(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  // Timer effect
  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            onExpire?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning, isPaused, onExpire]);

  // Format time display
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Get progress percentage
  const getProgress = (): number => {
    return ((duration - timeLeft) / duration) * 100;
  };

  // Get status color based on time left
  const getStatusColor = (): 'green' | 'yellow' | 'red' => {
    const percentage = (timeLeft / duration) * 100;
    if (percentage > 50) return 'green';
    if (percentage > 25) return 'yellow';
    return 'red';
  };

  return {
    timeLeft,
    isRunning,
    isPaused,
    start,
    pause,
    resume,
    reset,
    stop,
    formatTime: formatTime(timeLeft),
    progress: getProgress(),
    statusColor: getStatusColor(),
  };
};