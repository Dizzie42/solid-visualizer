import { renderHook, act } from '@testing-library/react';
import { usePrinciples } from '../hooks/usePrinciples';
import { PRINCIPLES } from '../data/principles';

describe('usePrinciples', () => {
  it('starts with all five principles selected', () => {
    const { result } = renderHook(() => usePrinciples());
    expect(result.current.selectedPrinciples).toHaveLength(5);
    expect(result.current.selectedIds.size).toBe(5);
  });

  it('deselects a principle when toggled off', () => {
    const { result } = renderHook(() => usePrinciples());
    act(() => { result.current.toggle('S'); });
    expect(result.current.selectedIds.has('S')).toBe(false);
    expect(result.current.selectedPrinciples).toHaveLength(4);
  });

  it('reselects a principle when toggled twice', () => {
    const { result } = renderHook(() => usePrinciples());
    act(() => { result.current.toggle('O'); });
    act(() => { result.current.toggle('O'); });
    expect(result.current.selectedIds.has('O')).toBe(true);
    expect(result.current.selectedPrinciples).toHaveLength(5);
  });

  it('can deselect all principles', () => {
    const { result } = renderHook(() => usePrinciples());
    act(() => {
      for (const p of PRINCIPLES) result.current.toggle(p.id);
    });
    expect(result.current.selectedPrinciples).toHaveLength(0);
    expect(result.current.selectedIds.size).toBe(0);
  });

  it('selectedPrinciples preserves original order', () => {
    const { result } = renderHook(() => usePrinciples());
    act(() => { result.current.toggle('O'); });
    const ids = result.current.selectedPrinciples.map((p) => p.id);
    expect(ids).toEqual(['S', 'L', 'I', 'D']);
  });
});
