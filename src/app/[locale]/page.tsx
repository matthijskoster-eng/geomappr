import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/locale";
import { Container } from "@/components/layout";
import { Heading, Text } from "@/components/typography";

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = toLocale(use(params).locale);
  setRequestLocale(locale);
  const t = useTranslations();

  return (
    <main id="main" className="flex-1 py-16 desktop:py-24">
      <Container className="flex max-w-prose flex-col gap-6">
        <Text variant="small" weight="semibold" tone="muted">
          {t("Common.tagline")}
        </Text>
        <Heading level={1}>{t("Home.heading")}</Heading>
        <Text tone="muted">{t("Home.intro")}</Text>
        <Link href="/styleguide" className="text-body font-semibold">
          {t("Home.styleguideLink")}
        </Link>
      </Container>
    </main>
  );
}
