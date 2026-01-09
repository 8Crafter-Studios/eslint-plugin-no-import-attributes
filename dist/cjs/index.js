"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.flatConfigs = exports.configs = exports.rules = exports.meta = exports.plugin = void 0;
const no_import_attributes_js_1 = require("./rules/no-import-attributes.js");
const packageContents_js_1 = require("./packageContents.js");
const rules = {
    "no-import-attributes": no_import_attributes_js_1.default,
};
const pluginBase = {
    meta: {
        name: packageContents_js_1.default.name,
        version: packageContents_js_1.default.version,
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
exports.plugin = plugin;
plugin.configs["flat/recommended"].plugins["no-import-attributes"] = plugin;
exports.default = plugin;
// For CommonJS, so that legacy configs work.
const _plugin_meta = plugin.meta;
exports.meta = _plugin_meta;
const _plugin_rules = plugin.rules;
exports.rules = _plugin_rules;
const _plugin_configs = plugin.configs;
exports.configs = _plugin_configs;
const _plugin_flatConfigs = plugin.flatConfigs;
exports.flatConfigs = _plugin_flatConfigs;
//# sourceMappingURL=index.js.map