
import { act, renderHook } from '@testing-library/react-hooks';
import { useCounter } from '../../src/core/useCounter';


describe('useCounter', () => {
  it('initialize with default value', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('increment by 1', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    expect(result.current.count).toBe(1);
  });

  it('decrement by step', () => {
    const { result } = renderHook(() => useCounter({ initialValue: 10, step: 2 }));
    act(() => result.current.decrement());
    expect(result.current.count).toBe(8);
  });

  it('reset to initial value', () => {
    const { result } = renderHook(() => useCounter({ initialValue: 5 }));
    act(() => {
      result.current.increment();
      result.current.reset();
    });
    expect(result.current.count).toBe(5);
  });
});
