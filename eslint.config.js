import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

// ESlint configuration for a project using JavaScript (ES6+), Jest, and Prettier
export default [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      ...js.configs.recommended.rules,
      "no-unused-vars": "warn",
      "no-console": "warn",
    },
  },
  prettier,
];
