import axe from "axe-core";

/** Draait axe-core op een gerenderde container en geeft de overtredingen terug. */
export async function axeViolations(container: Element) {
  const results = await axe.run(container, {
    rules: {
      // jsdom berekent geen echte kleuren; contrast testen we via de tokens.
      "color-contrast": { enabled: false },
    },
  });
  return results.violations.map((v) => `${v.id}: ${v.help}`);
}
