import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseTokens, type TokenMap } from "./tokens";

/** Alleen tijdens de build (server components): leest src/styles/tokens.css. */
export function loadTokens(): TokenMap {
  return parseTokens(readFileSync(join(process.cwd(), "src/styles/tokens.css"), "utf8"));
}
