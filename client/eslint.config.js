import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactPlugin from 'eslint-plugin-react'

export default [
  { ignores: ['dist/**', 'node_modules/**', 'coverage/**'] },

  // App source (JS/JSX)
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser }
    },
    plugins: { 'react-hooks': reactHooks, 'react': reactPlugin },
    settings: { react: { version: 'detect' } },
    rules: {
      ...js.configs.recommended.rules,
      ...reactPlugin.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,

      // Our project choices:
      'react/react-in-jsx-scope': 'off',   // React 17+ automatic JSX runtime
      'react/prop-types': 'off',           // we’re not using PropTypes
      'no-unused-vars': ['warn', { ignoreRestSiblings: true }],
      'no-empty': 'off'                    // allow harmless empty blocks in JSX helpers
    }
  },

  // Test files (Vitest globals)
  {
    files: ['src/**/*.{test,spec}.{js,jsx,ts,tsx}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        vi: 'readonly', describe: 'readonly', test: 'readonly', expect: 'readonly'
      }
    }
  },

  // Node-based config files
  {
    files: ['vite.config.js', 'tailwind.config.js', 'postcss.config.js', 'eslint.config.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.node, __dirname: 'readonly', module: 'readonly', process: 'readonly' }
    }
  }
]
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
