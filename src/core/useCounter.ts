import { useState, useCallback } from 'react';

interface UseCounterOptions {
  initialValue?: number;
  step?: number;
}

export const useCounter = ({ initialValue = 0, step = 1 }: UseCounterOptions = {}) => {
  const [count, setCount] = useState<number>(initialValue);

  const increment = useCallback(() => setCount(prev => prev + step), [step]);
  const decrement = useCallback(() => setCount(prev => prev - step), [step]);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);

  return { count, increment, decrement, reset };
};
