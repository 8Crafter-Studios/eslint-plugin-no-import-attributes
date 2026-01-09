import type { Plugin, LegacyConfigObject, ConfigObject } from "@eslint/core";
declare const pluginBase: {
    meta: {
        name: string;
        version: string;
        namespace: "no-import-attributes";
    };
    rules: {
        "no-import-attributes": {
            meta: {
                type: "problem";
                docs: {
                    description: string;
                    recommended: boolean;
                };
                schema: {
                    oneOf: ({
                        type: "string";
                        properties?: never;
                        additionalProperties?: never;
                    } | {
                        type: "object";
                        properties: {
                            message: {
                                type: "string";
                            };
                        };
                        additionalProperties: false;
                    })[];
                }[];
                defaultOptions: any[];
                fixable: "code";
                messages: {
                    forbidden: string;
                };
            };
            create(context: import("eslint").Rule.RuleContext): {
                ImportDeclaration(node: import("estree").ImportDeclaration & import("eslint").Rule.NodeParentExtension): void;
            };
        };
    };
};
declare const pluginConfigs: {
    recommended: {
        plugins: string[];
        rules: {
            "no-import-attributes/no-import-attributes": "error";
        };
    };
    "flat/recommended": {
        name: string;
        plugins: {
            "no-import-attributes": /* typeof import("eslint-plugin-no-import-attributes")["default"] */ typeof pluginBase & Plugin;
        };
        rules: {
            "no-import-attributes/no-import-attributes": "error";
        };
    };
};
declare const flatConfigs: { [config in Extract<keyof typeof pluginConfigs, `flat/${string}`> as config extends `flat/${infer name}` ? name : never]: (typeof pluginConfigs)[config]; };
declare const plugin: {
    configs: { [config in keyof typeof pluginConfigs]: config extends `flat/${infer name extends keyof typeof flatConfigs}` ? ConfigObject<(typeof flatConfigs)[name]["rules"]> : LegacyConfigObject<(typeof pluginConfigs)[config]["rules"]>; };
    flatConfigs: { [config in keyof typeof flatConfigs]: ConfigObject<(typeof flatConfigs)[config]["rules"]>; };
    meta: {
        name: string;
        version: string;
        namespace: "no-import-attributes";
    };
    rules: {
        "no-import-attributes": {
            meta: {
                type: "problem";
                docs: {
                    description: string;
                    recommended: boolean;
                };
                schema: {
                    oneOf: ({
                        type: "string";
                        properties?: never;
                        additionalProperties?: never;
                    } | {
                        type: "object";
                        properties: {
                            message: {
                                type: "string";
                            };
                        };
                        additionalProperties: false;
                    })[];
                }[];
                defaultOptions: any[];
                fixable: "code";
                messages: {
                    forbidden: string;
                };
            };
            create(context: import("eslint").Rule.RuleContext): {
                ImportDeclaration(node: import("estree").ImportDeclaration & import("eslint").Rule.NodeParentExtension): void;
            };
        };
    };
};
export default plugin;
declare const _plugin_meta: {
    name: string;
    version: string;
    namespace: "no-import-attributes";
};
declare const _plugin_rules: {
    "no-import-attributes": {
        meta: {
            type: "problem";
            docs: {
                description: string;
                recommended: boolean;
            };
            schema: {
                oneOf: ({
                    type: "string";
                    properties?: never;
                    additionalProperties?: never;
                } | {
                    type: "object";
                    properties: {
                        message: {
                            type: "string";
                        };
                    };
                    additionalProperties: false;
                })[];
            }[];
            defaultOptions: any[];
            fixable: "code";
            messages: {
                forbidden: string;
            };
        };
        create(context: import("eslint").Rule.RuleContext): {
            ImportDeclaration(node: import("estree").ImportDeclaration & import("eslint").Rule.NodeParentExtension): void;
        };
    };
};
declare const _plugin_configs: {
    recommended: LegacyConfigObject<{
        "no-import-attributes/no-import-attributes": "error";
    }, {
        "no-import-attributes/no-import-attributes": "error";
    }>;
    "flat/recommended": ConfigObject<{
        "no-import-attributes/no-import-attributes": "error";
    }>;
};
declare const _plugin_flatConfigs: {
    recommended: ConfigObject<{
        "no-import-attributes/no-import-attributes": "error";
    }>;
};
export { plugin, _plugin_meta as meta, _plugin_rules as rules, _plugin_configs as configs, _plugin_flatConfigs as flatConfigs };
