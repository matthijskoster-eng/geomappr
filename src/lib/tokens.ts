/**
 * Leest de tokens uit tokens.css, zodat styleguide en tests dezelfde bron
 * gebruiken als de app. Geen tweede lijst met waarden onderhouden.
 */
export type TokenMap = Record<string, string>;

export function parseTokens(css: string): TokenMap {
  const map: TokenMap = {};
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const re = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  for (const m of withoutComments.matchAll(re)) {
    const value = m[2].trim().replace(/\s+/g, " ");
    if (value !== "initial") map[m[1]] = value;
  }
  return map;
}

/** Volgt var()-verwijzingen tot een concrete waarde. */
export function resolveToken(tokens: TokenMap, name: string, depth = 0): string | undefined {
  const value = tokens[name];
  if (value === undefined || depth > 10) return value;
  const ref = value.match(/^var\((--[a-z0-9-]+)\)$/i);
  return ref ? resolveToken(tokens, ref[1], depth + 1) : value;
}

export function tokensWithPrefix(tokens: TokenMap, prefix: string): [string, string][] {
  return Object.entries(tokens).filter(([k]) => k.startsWith(prefix));
}
