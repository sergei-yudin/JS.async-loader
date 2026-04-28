import js from '@eslint/js';
import globals from 'globals';

export default [
    {
        ignores: ['dist/**', 'coverage/**', 'node_modules/**'],
    },
    js.configs.recommended,
    {
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        rules: {
            'no-console': 'off',
            'no-unused-vars': 'error',
            'no-undef': 'error',
        },
    },
    {
        files: ['**/__tests__/**/*.js', '**/*.test.js'],
        languageOptions: {
            globals: {
                ...globals.jest,
            },
        },
    },
];