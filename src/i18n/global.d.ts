import type messages from "../messages/nl.json";
import type { routing } from "./routing";

// Typeveilige vertaalsleutels: een ontbrekende sleutel is een compileerfout.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
