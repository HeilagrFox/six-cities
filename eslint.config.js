import reactHooks from 'eslint-plugin-react-hooks';

import htmlacademy from 'eslint-config-htmlacademy/react-typescript';

export default [
  {ignores: ['coverage/**', 'dist/**']},
  ...htmlacademy,
  reactHooks.configs.flat.recommended,
  {
    rules: {
      'check-file/filename-naming-convention': ['error', {
        '**/*.{js,ts,jsx,tsx}': 'KEBAB_CASE',
      }, {ignoreMiddleExtensions: true}],
    },
  },
];
