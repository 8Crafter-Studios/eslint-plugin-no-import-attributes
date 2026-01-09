# eslint-plugin-no-import-attributes

<!-- ![Thumbnail](./assets/thumbnail.png) --> <!-- TODO -->

[![NPM Downloads](https://img.shields.io/npm/d18m/eslint-plugin-no-import-attributes)](https://npmjs.com/package/eslint-plugin-no-import-attributes)
[![NPM Version](https://img.shields.io/npm/v/eslint-plugin-no-import-attributes)](https://npmjs.com/package/eslint-plugin-no-import-attributes)
[![NPM License](https://img.shields.io/npm/l/eslint-plugin-no-import-attributes)](https://npmjs.com/package/eslint-plugin-no-import-attributes)
[![NPM Last Update](https://img.shields.io/npm/last-update/eslint-plugin-no-import-attributes)](https://npmjs.com/package/eslint-plugin-no-import-attributes)
[![NPM Unpacked Size](https://img.shields.io/npm/unpacked-size/eslint-plugin-no-import-attributes)](https://npmjs.com/package/eslint-plugin-no-import-attributes)
[![GitHub last commit](https://img.shields.io/github/last-commit/8Crafter-Studios/eslint-plugin-no-import-attributes)](https://github.com/8Crafter-Studios/eslint-plugin-no-import-attributes/commits/main)
[![Discord](https://img.shields.io/discord/1213197616570048512?logo=discord&label=discord&link=https%3A%2F%2Fdiscord.8crafter.com)](https://discord.8crafter.com)

An ESLint plugin that bans import attributes (`with {}`).

The plugin support custom messages and quick fixes.

## Installation

Install ESLint if you haven't already:

```bash
npm i eslint --save-dev
```

Install the plugin:

```bash
npm i eslint-plugin-no-import-attributes --save-dev
```

## Usage

### Flat Config

Here are six examples of flat configs using this plugin:

```js
// eslint.config.js
import noImportAttributes from "eslint-plugin-no-import-attributes";

export default [
    // Enables the plugin and sets the `no-import-attributes/no-import-attributes` rule to "error".
    noImportAttributes.flatConfigs.recommended,
];
```

```js
// eslint.config.js
import noImportAttributes from "eslint-plugin-no-import-attributes";

export default [
    // Enables the plugin and sets the `no-import-attributes/no-import-attributes` rule to "error".
    noImportAttributes.flatConfigs.recommended,
    {
        rules: {
            // Sets the message for the `no-import-attributes/no-import-attributes` rule to "Import attributes are not supported.".
            "no-import-attributes/no-import-attributes": ["error", "Import attributes are not supported."],
        },
    },
];
```

```mjs
// eslint.config.mjs
import noImportAttributes from "eslint-plugin-no-import-attributes";

export default [
    // Enables the plugin and sets the `no-import-attributes/no-import-attributes` rule to "error".
    noImportAttributes.flatConfigs.recommended,
    {
        rules: {
            // Sets the message for the `no-import-attributes/no-import-attributes` rule to "Import attributes are not supported.".
            "no-import-attributes/no-import-attributes": ["error", { message: "Import attributes are not supported." }],
        },
    },
];
```

```mjs
// eslint.config.mjs
import noImportAttributes from "eslint-plugin-no-import-attributes";

export default [
    {
        plugins: {
            // Enables the plugin.
            "no-import-attributes": noImportAttributes,
        },
        rules: {
            // Sets the message for the `no-import-attributes/no-import-attributes` rule to "Import attributes are not supported.", and sets the severity to "error".
            "no-import-attributes/no-import-attributes": ["error", { message: "Import attributes are not supported." }],
        },
    },
];
```

```cjs
// eslint.config.cjs
const noImportAttributes = require("eslint-plugin-no-import-attributes");

module.exports = [
    // Enables the plugin and sets the `no-import-attributes/no-import-attributes` rule to "error".
    noImportAttributes.flatConfigs.recommended,
    {
        rules: {
            // Sets the message for the `no-import-attributes/no-import-attributes` rule to "Import attributes are not supported.".
            "no-import-attributes/no-import-attributes": ["error", { message: "Import attributes are not supported." }],
        },
    },
];
```

```cjs
// eslint.config.cjs
const noImportAttributes = require("eslint-plugin-no-import-attributes");

module.exports = defineConfig([
    // Enables the plugin and sets the `no-import-attributes/no-import-attributes` rule to "error".
    noImportAttributes.flatConfigs.recommended,
    {
        rules: {
            // Sets the message for the `no-import-attributes/no-import-attributes` rule to "Import attributes are not recommended.", and sets the severity to "warn".
            "no-import-attributes/no-import-attributes": ["warn", "Import attributes are not recommended."],
        },
    },
]);
```

### Legacy Config

Here are four examples of legacy configs using this plugin:

```json
// .eslintrc.json
{
    "extends": [
        // Enables the plugin and sets the `no-import-attributes/no-import-attributes` rule to "error".
        "plugin:no-import-attributes/recommended"
    ]
}
```

```json
// .eslintrc
{
    "extends": [
        // Enables the plugin and sets the `no-import-attributes/no-import-attributes` rule to "error".
        "plugin:no-import-attributes/recommended"
    ],
    "rules": {
        // Sets the message for the `no-import-attributes/no-import-attributes` rule to "Import attributes are not recommended.", and sets the severity to "warn".
        "no-import-attributes/no-import-attributes": ["warn", "Import attributes are not recommended."]
    }
}
```

```json
// .eslintrc
{
    "plugins": [
        // Enables the plugin.
        "no-import-attributes"
    ],
    "rules": {
        // Sets the message for the `no-import-attributes/no-import-attributes` rule to "Import attributes are not recommended.", and sets the severity to "warn".
        "no-import-attributes/no-import-attributes": ["warn", "Import attributes are not recommended."]
    }
}
```

```cjs
// .eslintrc.cjs
/* eslint-env node */
module.exports = {
    extends: ["plugin:no-import-attributes/recommended"],
    rules: {
        // Sets the message for the `no-import-attributes/no-import-attributes` rule to "Import attributes are not recommended.", and sets the severity to "warn".
        "no-import-attributes/no-import-attributes": ["warn", "Import attributes are not recommended."],
    },
};
```

## Planned Features/Improvements

-   Add support for banning import attributes in dynamic `import()` statements.
-   Fix the bug where the quick fix removes comments that are placed in between the import source and the with keyword.
