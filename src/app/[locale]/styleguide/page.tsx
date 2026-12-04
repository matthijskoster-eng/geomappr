import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { toLocale } from "@/i18n/locale";
import { Container } from "@/components/layout";
import { Heading, Text } from "@/components/typography";
import { contrastRatio } from "@/lib/contrast";
import { resolveToken, tokensWithPrefix } from "@/lib/tokens";
import { loadTokens } from "@/lib/tokens.server";
import { ComponentShowcase } from "./ComponentShowcase";

// Namen van brandkleuren zijn merknamen en worden niet vertaald.
const BRAND_COLORS: [string, string][] = [
  ["Ocean Navy", "--color-navy-900"],
  ["Explorer Blue", "--color-blue-500"],
  ["Discovery Teal", "--color-teal-400"],
  ["Adventure Amber", "--color-amber-400"],
  ["Cloud", "--color-cloud"],
  ["Pure White", "--color-white"],
  ["Slate", "--color-slate-500"],
  ["Success", "--color-success-500"],
  ["Error", "--color-error-500"],
  ["Warning", "--color-warning-500"],
];

const SEMANTIC_PREFIXES = [
  "--color-canvas",
  "--color-surface",
  "--color-fg",
  "--color-line",
  "--color-action",
  "--color-focus",
  "--color-disabled",
  "--color-success",
  "--color-error",
  "--color-warning",
  "--color-info",
];

// Volledige classnames uitschrijven, zodat Tailwind ze vindt.
const TYPE_SCALE = [
  ["h1", "text-h1"],
  ["h2", "text-h2"],
  ["h3", "text-h3"],
  ["h4", "text-h4"],
  ["body", "text-body"],
  ["small", "text-small"],
  ["caption", "text-caption"],
] as const;
const SPACING_STEPS = [1, 2, 3, 4, 6, 8, 10, 12, 16];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/styleguide">): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Styleguide" });
  return { title: t("title") };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border-t border-line pt-10">
      <Heading level={2}>{title}</Heading>
      {children}
    </section>
  );
}

export default async function StyleguidePage({
  params,
}: PageProps<"/[locale]/styleguide">) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Styleguide" });
  const tokens = loadTokens();

  // Semantische tokens: alles met een betekenisnaam, zonder primitieve tinten (-50, -500 …).
  const semantic = tokensWithPrefix(tokens, "--color-").filter(
    ([name]) =>
      !/-\d+$/.test(name) &&
      SEMANTIC_PREFIXES.some((p) => name === p || name.startsWith(`${p}-`)),
  );

  return (
    <main id="main" className="flex-1 py-12 desktop:py-16">
      <Container className="flex flex-col gap-12">
        <header className="flex flex-col gap-3">
          <Heading level={1}>{t("title")}</Heading>
          <Text tone="muted" className="max-w-prose">
            {t("intro")}
          </Text>
        </header>

        <Section title={t("colors")}>
          <Heading level={3}>{t("brandColors")}</Heading>
          <ul className="grid grid-cols-2 gap-4 tablet:grid-cols-3 desktop:grid-cols-5">
            {BRAND_COLORS.map(([label, token]) => {
              const hex = resolveToken(tokens, token) ?? "";
              return (
                <li key={token} className="overflow-hidden rounded-lg border border-line bg-surface">
                  <div className="h-20" style={{ backgroundColor: `var(${token})` }} />
                  <div className="flex flex-col gap-1 p-3">
                    <Text variant="small" weight="semibold">{label}</Text>
                    <Text variant="caption" tone="muted" className="font-mono">
                      {hex.toUpperCase()}
                    </Text>
                    <Text variant="caption" tone="muted">
                      {t("contrastOnWhite", { ratio: contrastRatio(hex, "#ffffff").toFixed(1) })}
                    </Text>
                  </div>
                </li>
              );
            })}
          </ul>

          <Heading level={3}>{t("semanticColors")}</Heading>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-2 tablet:grid-cols-2 desktop:grid-cols-3">
            {semantic.map(([name, value]) => (
              <li key={name} className="flex items-center gap-3">
                <span
                  className="size-8 shrink-0 rounded-md border border-line"
                  style={{ backgroundColor: `var(${name})` }}
                />
                <span className="flex min-w-0 flex-col">
                  <Text as="code" variant="small" weight="medium" className="font-mono">
                    {name.replace("--color-", "")}
                  </Text>
                  <Text as="span" variant="caption" tone="muted" className="truncate font-mono">
                    {value}
                  </Text>
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t("typography")}>
          <ul className="flex flex-col gap-6">
            {TYPE_SCALE.map(([step, className]) => (
              <li key={step} className="grid gap-1 tablet:grid-cols-[8rem_1fr] tablet:items-baseline">
                <Text as="span" variant="caption" tone="muted" className="font-mono">
                  {step} · {Math.round(parseFloat(tokens[`--text-${step}`]) * 16)}px
                </Text>
                <span className={className}>{t("sample")}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t("spacing")}>
          <ul className="flex flex-col gap-2">
            {SPACING_STEPS.map((n) => (
              <li key={n} className="flex items-center gap-4">
                <Text as="span" variant="caption" tone="muted" className="w-20 shrink-0 font-mono">
                  {n} · {n * 4}px
                </Text>
                <span className="h-3 rounded-sm bg-action" style={{ width: `calc(var(--spacing) * ${n})` }} />
              </li>
            ))}
          </ul>
        </Section>

        <div className="grid gap-12 desktop:grid-cols-2">
          <Section title={t("radii")}>
            <ul className="flex flex-wrap gap-4">
              {tokensWithPrefix(tokens, "--radius-").map(([name, value]) => (
                <li key={name} className="flex flex-col items-center gap-2">
                  <span
                    className="size-16 border-2 border-action bg-action-subtle"
                    style={{ borderRadius: `var(${name})` }}
                  />
                  <Text as="span" variant="caption" tone="muted" className="font-mono">
                    {name.replace("--radius-", "")} · {value}
                  </Text>
                </li>
              ))}
            </ul>
          </Section>

          <Section title={t("shadows")}>
            <ul className="flex flex-wrap gap-6">
              {tokensWithPrefix(tokens, "--shadow-").map(([name]) => (
                <li key={name} className="flex flex-col items-center gap-2">
                  <span
                    className="size-20 rounded-lg bg-surface"
                    style={{ boxShadow: `var(${name})` }}
                  />
                  <Text as="span" variant="caption" tone="muted" className="font-mono">
                    {name.replace("--shadow-", "")}
                  </Text>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <Section title={t("components")}>
          <ComponentShowcase />
        </Section>
      </Container>
    </main>
  );
}
