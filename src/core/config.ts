import get from '../helpers/get'
import type { IFuseOptions } from '../types'

// The default of computeScore, outside the frozen Config.
export const DEFAULT_IGNORE_FIELD_NORM = false

export const MatchOptions = {
  includeMatches: false,
  findAllMatches: false,
  minMatchCharLength: 1
}

export const BasicOptions = {
  isCaseSensitive: false,
  ignoreDiacritics: false,
  includeScore: false,
  keys: [] as any[],
  shouldSort: true,
  sortFn: compareResults
}

/**
 * @ensures !(a.score < b.score) || result < 0
 * @ensures !(a.score > b.score) || result > 0
 * @ensures !(a.score === b.score && a.idx < b.idx) || result < 0
 * @ensures !(a.score === b.score && a.idx > b.idx) || result > 0
 */
function compareResults(
  a: { score: number; idx: number },
  b: { score: number; idx: number }
): number {
  return a.score === b.score
    ? a.idx < b.idx
      ? -1
      : 1
    : a.score < b.score
      ? -1
      : 1
}

export const FuzzyOptions = {
  location: 0,
  threshold: 0.6,
  distance: 100
}

export const AdvancedOptions = {
  useExtendedSearch: false,
  useTokenSearch: false,
  tokenize: undefined as IFuseOptions<any>['tokenize'],
  tokenMatch: 'any' as 'all' | 'any',
  getFn: get as any,
  ignoreLocation: false,
  ignoreFieldNorm: DEFAULT_IGNORE_FIELD_NORM,
  fieldNormWeight: 1,
  matchAlgorithm: 'myers' as 'myers' | 'bitap'
}

const Config: Required<IFuseOptions<any>> = Object.freeze({
  ...BasicOptions,
  ...MatchOptions,
  ...FuzzyOptions,
  ...AdvancedOptions
}) as Required<IFuseOptions<any>>

export default Config
