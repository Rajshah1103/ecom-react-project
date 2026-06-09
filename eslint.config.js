import js from '@eslint/js';
import reactPlugin from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import sonarjs from 'eslint-plugin-sonarjs';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';

export default [
    {
        ignores: ['build/**', 'dist/**'],
    },
    js.configs.recommended,
    {
        files: ['src/**/*.{js,jsx}'],
        plugins: {
            react: reactPlugin,
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
            'jsx-a11y': jsxA11y,
            sonarjs,
            prettier: prettierPlugin,
        },
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.browser,
                ...globals.es2021,
                ...globals.jest,
            },
            parserOptions: {
                ecmaFeatures: { jsx: true },
            },
        },
        settings: {
            react: { version: 'detect' },
        },
        rules: {
            // React recommended (spread, then override noisy ones below)
            ...reactPlugin.configs.recommended.rules,
            'react/react-in-jsx-scope': 'off',
            'react/jsx-uses-react': 'off',
            // Downgrade to warn — prop-types are declared in most components but not all
            'react/prop-types': 'warn',
            'react/no-unescaped-entities': 'warn',
            'react/jsx-no-target-blank': 'warn',
            'react/no-children-prop': 'warn',
            'react/display-name': 'warn',

            // React Hooks — rules-of-hooks catches actual bugs, keep as error
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',

            // Vite fast refresh
            'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

            // Prettier formatting — warn only
            'prettier/prettier': 'warn',

            // Override js.configs.recommended errors → warn for existing code
            'no-unused-vars': 'warn',
            'no-undef': 'warn',
            'no-console': 'warn',
            'no-alert': 'error',
            'no-useless-escape': 'warn',
            'no-useless-assignment': 'warn',
            'no-unsafe-optional-chaining': 'warn',
            'no-case-declarations': 'warn',
            'no-constant-binary-expression': 'warn',
            'no-empty': 'warn',
            'no-fallthrough': 'warn',

            // SonarJS — curated subset as warnings (equivalent to old v1 recommended-legacy)
            'sonarjs/no-duplicate-string': 'warn',
            'sonarjs/cognitive-complexity': ['warn', 15],
            'sonarjs/no-identical-functions': 'warn',
            'sonarjs/no-identical-expressions': 'warn',
            'sonarjs/no-redundant-boolean': 'warn',
        },
    },
    prettierConfig,
];
