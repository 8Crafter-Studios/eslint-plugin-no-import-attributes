import type { Rule } from "eslint";

const rule = {
    meta: {
        type: "problem",
        docs: {
            description: "Disallow import attributes (`with {}`)",
            recommended: true,
        },

        schema: [
            {
                oneOf: [
                    { type: "string" },
                    {
                        type: "object",
                        properties: {
                            message: { type: "string" },
                        },
                        additionalProperties: false,
                    },
                ],
            },
        ],
        defaultOptions: [] as any[],
        fixable: "code",
        messages: {
            forbidden: "Import attributes (`with {}`) are forbidden.",
        },
    },

    create(context) {
        const source = context.sourceCode;

        // Extract custom message if provided
        const option = context.options[0];
        let customMessage = null;

        if (typeof option === "string") {
            customMessage = option;
        } else if (option && typeof option === "object" && option.message) {
            customMessage = option.message;
        }

        return {
            ImportDeclaration(node) {
                const tokens = source.getTokens(node);

                const withToken = tokens.find((t) => t.type === "Keyword" && t.value === "with");

                if (!withToken) return;

                const startIndex = tokens.indexOf(withToken);
                const openBrace = tokens.find((t, i) => i > startIndex && t.value === "{");
                const closeBrace = tokens.find((t, i) => i > startIndex && t.value === "}");

                if (!openBrace || !closeBrace) {
                    context.report({ node, loc: withToken.loc, message: customMessage || rule.meta.messages.forbidden });
                    return;
                }

                // TODO: Add support for banning import attributes on dynamic imports.
                // TODO: Fix the bug where the quick fix removes comments that are placed in between the import source and the with keyword.
                context.report({
                    loc: { start: withToken.loc.start, end: closeBrace.loc.end },
                    node,
                    message: customMessage || rule.meta.messages.forbidden,
                    fix(fixer) {
                        return fixer.removeRange([tokens[tokens.indexOf(withToken) - 1]?.range[1] ?? withToken.range[0], closeBrace.range[1]]);
                    },
                });
            },
        };
    },
} satisfies Rule.RuleModule;

export default rule;
