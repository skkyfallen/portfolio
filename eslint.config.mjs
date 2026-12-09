import svelte from "eslint-plugin-svelte";

// Minimal Svelte 5 flat config. The `lint` npm script currently runs
// `svelte-check` (see package.json), which also type-checks `lang="ts"`
// component scripts that a bare ESLint/ESPree setup cannot parse.
export default [
  ...svelte.configs["flat/recommended"],
  {
    ignores: ["build/**", ".svelte-kit/**", "node_modules/**"],
  },
];
