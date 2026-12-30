# VerifyScript contracts

The JSDoc comments on 49 functions and methods in `src` contain contracts. [VerifyScript](https://github.com/bhouston/verifyscript) proves them for all inputs that meet the `@requires` clauses:

```sh
npm ci --ignore-scripts
npx verifyscript@0.0.22 check -p verifyscript.tsconfig.json
```

The expected result is 49 verified functions and no diagnostics. The check can take several minutes.

The contracts cover:

- the combined score of a result and the order of results
- the search functions for exact, prefix, suffix and inverse terms, and how a query is split into terms
- the word count of a field, and the binary search that renumbers records after a removal
- the packed entries and the document list of the token index
- the validation of positions and norms in saved indexes
- type checks, conversion to strings, and error messages

They do not cover the fuzzy matching algorithms, the highlighted ranges, or `search` as a whole.

Two contracts name limits that callers can exceed:

- `isKnownOperator` requires a name that starts with `$`. It accepts `constructor` and other names that every object inherits.
- `isAllowedWeight` requires a finite weight. It accepts `NaN` and `Infinity`.
