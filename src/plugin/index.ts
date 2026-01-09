import type { Plugin, LegacyConfigObject, ConfigObject } from "@eslint/core";
import noImportAttributes from "./rules/no-import-attributes.js";
import _package from "./packageContents.js";

const rules = {
    "no-import-attributes": noImportAttributes,
};

const pluginBase = {
    meta: {
        name: _package.name,
        version: _package.version,
        namespace: "no-import-attributes" as const,
    },
    rules,
} satisfies Plugin;

const pluginConfigs = {
    recommended: {
        plugins: ["no-import-attributes"],
        rules: {
            "no-import-attributes/no-import-attributes": "error",
        },
    },
    "flat/recommended": {
        name: "no-import-attributes/recommended",
        plugins: {
            "no-import-attributes": pluginBase as /* typeof import("eslint-plugin-no-import-attributes")["default"] */ typeof pluginBase &
                Plugin,
        },
        rules: {
            "no-import-attributes/no-import-attributes": "error",
        },
    },
} satisfies NonNullable<Plugin["configs"]>;

const flatConfigs = Object.fromEntries(
    Object.entries(pluginConfigs)
        .filter(([name]) => name.startsWith("flat/"))
        .map(([name, config]) => [name.slice(5), config])
) as {
    [config in Extract<keyof typeof pluginConfigs, `flat/${string}`> as config extends `flat/${infer name}` ? name : never]: (typeof pluginConfigs)[config];
};

const plugin = {
    ...pluginBase,
    configs: pluginConfigs as {
        [config in keyof typeof pluginConfigs]: config extends `flat/${infer name extends keyof typeof flatConfigs}`
            ? ConfigObject<(typeof flatConfigs)[name]["rules"]>
            : LegacyConfigObject<(typeof pluginConfigs)[config]["rules"]>;
    },
    flatConfigs: flatConfigs as { [config in keyof typeof flatConfigs]: ConfigObject<(typeof flatConfigs)[config]["rules"]> },
} satisfies Plugin & Record<"flatConfigs", any>;

plugin.configs["flat/recommended"].plugins!["no-import-attributes"] = plugin;

export default plugin;

// For CommonJS, so that legacy configs work.
const _plugin_meta = plugin.meta;
const _plugin_rules = plugin.rules;
const _plugin_configs = plugin.configs;
const _plugin_flatConfigs = plugin.flatConfigs;
export { plugin, _plugin_meta as meta, _plugin_rules as rules, _plugin_configs as configs, _plugin_flatConfigs as flatConfigs };
