import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import drizzle from "ultracite/oxlint/drizzle";
import next from "ultracite/oxlint/next";
import react from "ultracite/oxlint/react";
import reactNative from "ultracite/oxlint/react-native";

export default defineConfig({
  env: core.env,
  extends: [core, react, next, reactNative, drizzle],
  ignorePatterns: core.ignorePatterns,
  rules: {
    "func-style": "off",
    "typescript/no-namespace": "off",
    "class-methods-use-this": "off",
    "unicorn/no-static-only-class": "off",
    "typescript/no-extraneous-class": "off",
    "typescript/parameter-properties": "off",
    "no-redeclare": "off",
    "arrow-body-style": "off",
    "typescript/no-explicit-any": "off",
    "jsx-a11y/label-has-associated-control": "off",
    "react/set-state-in-effect": "off",
    "jsx-a11y/prefer-tag-over-role": "off",
    "no-param-reassign": "off",
  },
});
