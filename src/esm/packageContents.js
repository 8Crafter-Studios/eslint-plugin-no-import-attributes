import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * @type {{ name: string; version: string } & Record<string, unknown>}
 */
const _default = JSON.parse(readFileSync(path.join(import.meta.dirname, "../../package.json"), "utf-8"));
export default _default;
