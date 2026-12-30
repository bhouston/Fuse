import { DEFAULT_IGNORE_FIELD_NORM } from './config'
import type { InternalResult, MatchScore } from '../types'

// Combines the total score so far with one match. A better match, a higher
// weight and a shorter field all lower the total.
/**
 * @requires 0 <= total && total <= 1 && 0 <= score && score <= 1
 * @requires (weight === null || (0 <= weight && weight <= 1)) && 0 <= norm && norm <= 1
 * @ensures range: 0 <= result && result <= 1
 * @ensures zero: total !== 0 || result === 0
 */
function addMatch(
  total: number,
  score: number,
  weight: number | null,
  norm: number
): number {
  const base = score === 0 && weight ? Number.EPSILON : score
  const factor = Math.pow(base, (weight || 1) * norm)
  /** @assert 0 <= factor && factor <= 1 */
  return total * factor
}

/**
 * @requires matches.every((match) => 0 <= match.score && match.score <= 1)
 * @requires matches.every((match) => 0 <= match.norm && match.norm <= 1)
 * @requires matches.every((match) => !match.key || (0 <= match.key.weight && match.key.weight <= 1))
 * @ensures range: 0 <= result && result <= 1
 * @ensures empty: matches.length > 0 || result === 1
 */
export function computeScoreSingle(
  matches: MatchScore[],
  { ignoreFieldNorm = DEFAULT_IGNORE_FIELD_NORM }: { ignoreFieldNorm?: boolean }
): number {
  let totalScore = 1

  /**
   * @invariant 0 <= totalScore && totalScore <= 1
   * @invariant matches.length > 0 || totalScore === 1
   */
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
