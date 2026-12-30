// Doubles a capacity until it holds `needed` items.
export function doubledCapacity(capacity: number, needed: number): number {
  let next = capacity
  while (next < needed) {
    next *= 2
  }
  return next
}
