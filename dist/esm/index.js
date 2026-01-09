import noImportAttributes from "./rules/no-import-attributes.js";
import _package from "./packageContents.js";
const rules = {
    "no-import-attributes": noImportAttributes,
};
const pluginBase = {
    meta: {
        name: _package.name,
        version: _package.version,
        namespace: "no-import-attributes",
    },
    rules,
};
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
            "no-import-attributes": pluginBase,
        },
        rules: {
            "no-import-attributes/no-import-attributes": "error",
        },
    },
};
const flatConfigs = Object.fromEntries(Object.entries(pluginConfigs)
    .filter(([name]) => name.startsWith("flat/"))
    .map(([name, config]) => [name.slice(5), config]));
const plugin = {
    ...pluginBase,
    configs: pluginConfigs,
    flatConfigs: flatConfigs,
};
plugin.configs["flat/recommended"].plugins["no-import-attributes"] = plugin;
export default plugin;
// For CommonJS, so that legacy configs work.
const _plugin_meta = plugin.meta;
const _plugin_rules = plugin.rules;
const _plugin_configs = plugin.configs;
const _plugin_flatConfigs = plugin.flatConfigs;
export { plugin, _plugin_meta as meta, _plugin_rules as rules, _plugin_configs as configs, _plugin_flatConfigs as flatConfigs };
//# sourceMappingURL=index.js.map