import type { Rule } from "eslint";
declare const rule: {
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
    create(context: Rule.RuleContext): {
        ImportDeclaration(node: import("estree").ImportDeclaration & Rule.NodeParentExtension): void;
    };
};
export default rule;
