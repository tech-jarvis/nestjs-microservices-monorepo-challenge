// eslint.config.js (Flat Config - ESLint v9)
import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import importPlugin from "eslint-plugin-import";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

/** @type {import("eslint").Linter.FlatConfig[]} */
export default [
    {
        files: ["**/*.ts"],
        languageOptions: {
            parser: tsparser,
            parserOptions: {
                project: ["tsconfig.json"],
                sourceType: "module",
            },
        },
        plugins: {
            "@typescript-eslint": tseslint,
            import: importPlugin,
            prettier: prettierPlugin,
        },
        rules: {
            ...tseslint.configs["recommended"].rules,
            ...prettierConfig.rules,

            // Custom recommended rules
            "prettier/prettier": "error",
            "import/no-unresolved": "off",
            "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
            "@typescript-eslint/no-explicit-any": "warn",
        },
    },
    {
        files: ["**/*.js"],
        rules: {
            "prettier/prettier": "error",
        },
    },
];
