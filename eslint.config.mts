import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";
import eslintPluginEslintPlugin from "eslint-plugin-eslint-plugin";
import importEslintPlugin from "eslint-plugin-import";
import js from "@eslint/js";

const ignoredFiles: string[] = [".git/**", "./development_scripts/**", "./test/**", "./dist/**", "./tsbuildinfo/**", "./node_modules/**"];

export default defineConfig(
    [
        js.configs.recommended,
        tseslint.configs.eslintRecommended,
        tseslint.configs.recommended,
        importEslintPlugin.flatConfigs.recommended,
        importEslintPlugin.flatConfigs.typescript,
        eslintPluginEslintPlugin.configs.recommended,
    ].map((config) =>
        // Stops the configs from applying on ignored files.
        Object.assign({}, config, {
            ignores: ignoredFiles,
        })
    ),
    {
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: "module",
            globals: {
                ...globals.es2015,
                ...globals.node,
            },
            parser: tseslint.parser,
        },
        plugins: {
            "eslint-plugin": eslintPluginEslintPlugin,
        },
        rules: {
            "eslint-plugin-import/no-unresolved": "off",
            "@typescript-eslint/no-non-null-assertion": "off",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-var-requires": "off",
            "@typescript-eslint/no-namespace": "off",
            "@typescript-eslint/no-unused-vars": "off",
            "@typescript-eslint/no-inferrable-types": "off",
            "@typescript-eslint/no-empty-function": "off",
            "@typescript-eslint/no-empty-interface": "off",
            "@typescript-eslint/ban-ts-comment": "off",
            "@typescript-eslint/no-non-null-asserted-optional-chain": "off",
            "@typescript-eslint/no-unnecessary-type-constraint": "off",
            "import/no-unresolved": "off",
            "no-inner-declarations": "off",
            "prefer-const": "off",
            "no-constant-condition": "off",
            "no-var": "off",
            "no-empty": "off",
            "no-empty-function": "off",
            "no-unused-vars": "off",
            "no-control-regex": "off",
        },
        linterOptions: {
            reportUnusedDisableDirectives: "off",
        },
        ignores: ignoredFiles,
    },
    {
        files: ["src/cjs/**"],
        rules: {
            "@typescript-eslint/no-require-imports": "off",
        },
    }
);
