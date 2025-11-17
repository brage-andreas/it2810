import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import unicorn from "eslint-plugin-unicorn";
import perfectionist from "eslint-plugin-perfectionist";
import importX from "eslint-plugin-import-x";
import tseslint from "typescript-eslint";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";
import stylistic from "@stylistic/eslint-plugin";
import { builtinModules } from "node:module";
import { globalIgnores } from "eslint/config";

export default tseslint.config([
  globalIgnores([
    "dist",
    "node_modules",
    "src/api/types/__generated__",
    "src/web/types/__generated__",
    "src/web/components/catalyst-ui",
  ]),

  {
    files: ["**/*.{ts,tsx}", "codegen.ts", "playwright.config.ts", "tsup.config.ts"],

    extends: [
      js.configs.recommended,
      stylistic.configs.recommended,

      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,

      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,

      perfectionist.configs["recommended-natural"],
      unicorn.configs.recommended,

      prettierConfig,
    ],

    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
      globals: globals.browser,
      parserOptions: {
        projectService: true,
      },
    },

    plugins: {
      import: importX,
      prettier: prettierPlugin,
    },

    settings: {
      "import/parsers": { "@typescript-eslint/parser": [".ts", ".tsx"] },
      "import/resolver": { typescript: true, node: true },
    },

    rules: {
      "perfectionist/sort-imports": ["error", { type: "line-length", order: "desc", newlinesBetween: "never" }],

      "unicorn/explicit-length-check": "off",
      "unicorn/no-array-reduce": "off",
      "unicorn/no-null": "off",
      "unicorn/no-useless-undefined": "off",
      "unicorn/prefer-ternary": "off",
      "unicorn/prevent-abbreviations": "off",

      "import/consistent-type-specifier-style": ["error", "prefer-inline"],
      "import/no-duplicates": ["error", { "prefer-inline": true }],
      "import/no-useless-path-segments": "error",
      "import/extensions": ["error", "ignorePackages"],

      "@typescript-eslint/array-type": ["error", { default: "generic" }],
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/consistent-type-definitions": "error",
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
      "@typescript-eslint/explicit-member-accessibility": "error",
      "@typescript-eslint/method-signature-style": ["error", "property"],
      "@typescript-eslint/no-base-to-string": "off",
      "@typescript-eslint/no-import-type-side-effects": "off",
      "@typescript-eslint/no-inferrable-types": "error",
      "@typescript-eslint/no-meaningless-void-operator": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "@typescript-eslint/no-non-null-asserted-nullish-coalescing": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/no-unnecessary-condition": "error",
      "@typescript-eslint/no-unnecessary-type-arguments": "error",
      "@typescript-eslint/no-unnecessary-type-assertion": "error",
      "@typescript-eslint/prefer-optional-chain": "error",
      "@typescript-eslint/prefer-readonly": "error",
      "@typescript-eslint/promise-function-async": "error",
      "@typescript-eslint/require-await": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "@typescript-eslint/prefer-nullish-coalescing": "off",

      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/no-unsafe-argument": "off",

      "arrow-body-style": ["error", "always"],
      "consistent-return": "error",
      "curly": "error",
      "eqeqeq": ["error", "smart"],
      "no-constant-binary-expression": "error",
      "no-constructor-return": "error",
      "no-else-return": "error",
      "no-extra-boolean-cast": "error",
      "no-implicit-coercion": "error",
      "no-invalid-regexp": "error",
      "no-lonely-if": "error",
      "no-multi-assign": "error",
      "no-multi-spaces": "error",
      "no-new-native-nonconstructor": "error",
      "no-param-reassign": "error",
      "no-self-compare": "error",
      "no-unneeded-ternary": "error",
      "no-unused-private-class-members": "error",
      "no-useless-concat": "error",
      "no-useless-escape": "error",
      "no-useless-rename": "error",
      "no-useless-return": "error",
      "no-var": "error",
      "object-curly-newline": [
        "error",
        {
          ExportDeclaration: { consistent: true, minProperties: 3, multiline: true },
          ObjectExpression: { consistent: true, minProperties: 3, multiline: true },
        },
      ],
      "object-shorthand": "error",
      "prefer-arrow-callback": "error",
      "prefer-const": "error",
      "prefer-template": "error",
      "quote-props": ["error", "consistent-as-needed"],
      "quotes": ["error", "double", { avoidEscape: true }],
      "yoda": ["error", "never"],
      "no-restricted-imports": [
        "error",
        {
          paths: builtinModules.map((m) => ({
            name: m,
            message: `Import from \`node:${m}\` instead.`,
          })),
        },
      ],

      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", next: "class", prev: "*" },
        { blankLine: "always", next: "do", prev: "*" },
        { blankLine: "always", next: "for", prev: "*" },
        { blankLine: "always", next: "function", prev: "*" },
        { blankLine: "always", next: "if", prev: "*" },
        { blankLine: "always", next: "interface", prev: "*" },
        { blankLine: "always", next: "return", prev: "*" },
        { blankLine: "always", next: "switch", prev: "*" },
        { blankLine: "always", next: "throw", prev: "*" },
        { blankLine: "always", next: "while", prev: "*" },
        { blankLine: "always", next: "*", prev: "directive" },
        { blankLine: "always", next: "*", prev: "import" },
        { blankLine: "always", next: "*", prev: "multiline-block-like" },
        { blankLine: "always", next: "*", prev: "multiline-const" },
        { blankLine: "always", next: "*", prev: "multiline-expression" },
        { blankLine: "always", next: "*", prev: "multiline-let" },
        { blankLine: "never", next: "import", prev: "import" },
      ],
    },
  },

  {
    files: ["src/**/*.ts", "e2e/**/*.ts"],
    rules: {
      "unicorn/filename-case": [
        "error",
        {
          cases: { kebabCase: true },
        },
      ],
    },
  },

  {
    files: ["src/**/*.tsx"],
    rules: {
      "unicorn/filename-case": [
        "error",
        {
          cases: { pascalCase: true },
        },
      ],
    },
  },
]);
