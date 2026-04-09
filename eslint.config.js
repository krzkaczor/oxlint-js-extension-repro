import importPlugin from 'eslint-plugin-import'
import tsParser from '@typescript-eslint/parser'

export default [
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      sourceType: 'module',
      ecmaVersion: 'latest'
    },
    plugins: {
      import: importPlugin
    },
    rules: {
      'import/extensions': [
        'error',
        'never',
        {
          js: 'never'
        }
      ]
    }
  }
]
