module.exports = {
  root: true,
  env: {
    browser: true,
    es6: true,
  },
  globals: {
    window: 'readonly',
    document: 'readonly',
  },
  extends: [
    'airbnb-base',
    'plugin:react/recommended',
    'eslint:recommended',
    'next/core-web-vitals',
    'plugin:@typescript-eslint/recommended',
  ],
  parserOptions: {
    parser: {
      ts: '@typescript-eslint/parser',
      js: '@typescript-eslint/parser',
      '<template>': 'espree',
    },
  },
  plugins: ['@typescript-eslint'],
  rules: {
    // Disallow the use of console.
    // @see https://eslint.org/docs/rules/no-console
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',

    // Disallow the use of debugger.
    // @see https://eslint.org/docs/rules/no-debugger
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',

    // Disallow reassignment of function parameters.
    // @see https://eslint.org/docs/rules/no-param-reassign
    'no-param-reassign': ['error', {
      props: true,
      ignorePropertyModificationsFor: [
        'state',
        'acc', // for reduce accumulators.
        'e', // for e.return-value.
      ],
    }],

    // /////////////////////////////////////////////////////////////////////////
    // `airbnb-base`: Overwrites
    //   https://github.com/airbnb/javascript
    // /////////////////////////////////////////////////////////////////////////

    // Disable `import/no-unresolved`, a peer dependency of `airbnb-base`.
    // @see https://github.com/benmosher/eslint-plugin-import/blob/master/docs/rules/no-unresolved.md
    'import/no-unresolved': 'off',

    'import/extensions': [0, { '<js>': 'always' }],

    // Enforce maximum line length.
    // @see https://eslint.org/docs/rules/max-len
    'max-len': ['error', 120, 2, {
      ignoreUrls: true,
      ignoreComments: false,
      ignoreRegExpLiterals: true,
      ignoreStrings: true,
      ignoreTemplateLiterals: true,
    }],

    // Enforce the consistent use of either backticks, double, or single quotes.
    // @see https://eslint.org/docs/rules/quotes,
    //   https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js
    quotes: ['error', 'single', { avoidEscape: true }],
    'import/no-extraneous-dependencies': 'off',
  },
};
