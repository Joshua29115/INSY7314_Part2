module.exports = {
  root: true,
  env: { node: true, es2022: true, jest: true },
  extends: ['eslint:recommended'],
  parserOptions: { ecmaVersion: 'latest' },
  rules: {
    'no-console': 'off',
    'no-unused-vars': ['warn', { ignoreRestSiblings: true }],
    'no-constant-condition': 'warn'
  },
  ignorePatterns: ['coverage/**', 'node_modules/**']
}
