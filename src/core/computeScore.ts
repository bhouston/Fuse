import { DEFAULT_IGNORE_FIELD_NORM } from './config'
import type { InternalResult, MatchScore } from '../types'

// Combines the total score so far with one match. A better match, a higher
// weight and a shorter field all lower the total.
function addMatch(
  total: number,
  score: number,
  weight: number | null,
  norm: number
): number {
  const base = score === 0 && weight ? Number.EPSILON : score
  const factor = Math.pow(base, (weight || 1) * norm)
  return total * factor
}

export function computeScoreSingle(
  matches: MatchScore[],
  { ignoreFieldNorm = DEFAULT_IGNORE_FIELD_NORM }: { ignoreFieldNorm?: boolean }
): number {
  let totalScore = 1

  for (const { key, norm, score } of matches) {
    totalScore = addMatch(
      totalScore,
      score,
      key ? key.weight : null,
      ignoreFieldNorm ? 1 : norm
    )
  }

  return totalScore
}

export default function computeScore(
  results: InternalResult[],
  { ignoreFieldNorm = DEFAULT_IGNORE_FIELD_NORM }: { ignoreFieldNorm?: boolean }
): void {
  results.forEach((result) => {
    result.score = computeScoreSingle(result.matches, { ignoreFieldNorm })
  })
}
