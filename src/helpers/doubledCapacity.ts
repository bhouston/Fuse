// Doubles a capacity until it holds `needed` items.
/**
 * @numeric int
 * @requires 1 <= capacity && capacity <= 4294967296
 * @requires 0 <= needed && needed <= 4294967296
 * @ensures enough: result >= needed && result >= capacity
 * @ensures tight: result === capacity || result < 2 * needed
 */
export function doubledCapacity(capacity: number, needed: number): number {
  let next = capacity
  /**
   * @invariant capacity <= next && (next === capacity || next < 2 * needed)
   * @decreases needed - next
   */
  while (next < needed) {
    next *= 2
  }
  return next
}
