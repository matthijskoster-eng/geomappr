"use client";

import { ArrowRight, BarChart3, Check, Copy, Info, Map, MoreHorizontal, Play, Plus, RotateCcw, Trash2, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Heading } from "@/components/typography";
import {
  Badge,
  Button,
  Card,
  CardFooter,
  CardHeader,
  Dropdown,
  DropdownItem,
  DropdownLabel,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownSeparator,
  IconButton,
  Input,
  Modal,
  ModalClose,
  NavBar,
  ProgressBar,
  Textarea,
  Tooltip,
} from "@/components/ui";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <Heading level={3}>{title}</Heading>
      {children}
    </div>
  );
}

/** Live voorbeelden van alle basiscomponenten, voor de styleguide. */
export function ComponentShowcase() {
  const t = useTranslations("Styleguide");
  const nav = useTranslations("Nav");
  const [region, setRegion] = useState("europe");

  return (
    <div className="flex flex-col gap-10">
      <Block title={t("navigation")}>
        <div className="overflow-hidden rounded-lg border border-line">
          <NavBar
            labels={{ home: nav("home"), nav: nav("label"), openMenu: nav("openMenu"), closeMenu: nav("closeMenu") }}
            items={[
              { href: "/styleguide", label: nav("practice"), icon: <Play /> },
              { href: "/maps", label: nav("maps"), icon: <Map /> },
              { href: "/progress", label: nav("progress"), icon: <BarChart3 /> },
              { href: "/teacher", label: nav("teacher"), icon: <Users /> },
            ]}
          />
        </div>
      </Block>

      <Block title={t("buttons")}>
        <div className="flex flex-wrap items-center gap-3">
          <Button iconEnd={<ArrowRight className="size-4" />}>{t("primary")}</Button>
          <Button variant="secondary" iconStart={<Map className="size-4" />}>{t("secondary")}</Button>
          <Button variant="ghost">{t("ghost")}</Button>
          <Button variant="danger" iconStart={<Trash2 className="size-4" />}>{t("danger")}</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">{t("primary")}</Button>
          <Button size="lg">{t("primary")}</Button>
          <Button loading loadingLabel={t("loading")}>{t("primary")}</Button>
          <Button disabled>{t("disabled")}</Button>
          <IconButton variant="secondary" label={t("zoomIn")} icon={<Plus className="size-5" />} />
        </div>
      </Block>

      <Block title={t("inputs")}>
        <div className="grid gap-6 tablet:grid-cols-2">
          <Input label={t("className")} hint={t("classNameHint")} />
          <Input label={t("code")} defaultValue="GEO-48X" error={t("codeError")} />
          <Textarea label={t("note")} optionalLabel={t("optional")} />
          <Input label={t("disabled")} disabled defaultValue="—" />
        </div>
      </Block>

      <Block title={t("cards")}>
        <div className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="flex gap-2">
                <Badge tone="accent">{t("badgeNew")}</Badge>
                <Badge>{t("badgeLevel")}</Badge>
              </div>
              <Heading level={4}>{t("cardTitle")}</Heading>
            </CardHeader>
            <p className="text-small text-fg-muted">{t("cardBody")}</p>
            <CardFooter>
              <Button size="sm" iconEnd={<ArrowRight className="size-4" />}>{t("primary")}</Button>
            </CardFooter>
          </Card>
          <Card elevation="raised">
            <ProgressBar label={t("mastery")} value={80} valueText={t("masteryValue")} tone="success" />
          </Card>
        </div>
      </Block>

      <Block title={t("badges")}>
        <div className="flex flex-wrap gap-2">
          <Badge>{t("badgeLevel")}</Badge>
          <Badge tone="info">{t("badgeInfo")}</Badge>
          <Badge tone="success" icon={<Check />}>{t("badgeDone")}</Badge>
          <Badge tone="warning" icon={<RotateCcw />}>{t("badgeRetry")}</Badge>
          <Badge tone="error">{t("badgeLate")}</Badge>
          <Badge tone="accent">{t("badgeNew")}</Badge>
          <Badge tone="highlight">{t("badgeHighlight")}</Badge>
        </div>
      </Block>

      <Block title={t("progress")}>
        <div className="flex max-w-prose flex-col gap-6">
          <ProgressBar label={t("quizProgress")} value={7} max={20} valueText={t("quizProgressValue")} />
          <ProgressBar label={t("mastery")} value={80} valueText={t("masteryValue")} tone="success" />
          <ProgressBar label={t("quizProgress")} value={35} tone="accent" size="sm" showLabel={false} />
        </div>
      </Block>

      <Block title={t("overlays")}>
        <div className="flex flex-wrap items-center gap-3">
          <Modal
            trigger={<Button variant="secondary">{t("openModal")}</Button>}
            title={t("modalTitle")}
            closeLabel={t("close")}
            size="sm"
            footer={
              <>
                <ModalClose asChild>
                  <Button variant="secondary">{t("cancel")}</Button>
                </ModalClose>
                <ModalClose asChild>
                  <Button variant="danger">{t("confirm")}</Button>
                </ModalClose>
              </>
            }
          >
            {t("modalBody")}
          </Modal>

          <Dropdown trigger={<Button variant="secondary">{t("region")}</Button>}>
            <DropdownLabel>{t("region")}</DropdownLabel>
            <DropdownRadioGroup value={region} onValueChange={setRegion}>
              <DropdownRadioItem value="europe">{t("regionEurope")}</DropdownRadioItem>
              <DropdownRadioItem value="africa">{t("regionAfrica")}</DropdownRadioItem>
              <DropdownRadioItem value="asia">{t("regionAsia")}</DropdownRadioItem>
            </DropdownRadioGroup>
          </Dropdown>

          <Dropdown align="end" trigger={<IconButton variant="ghost" label={t("actions")} icon={<MoreHorizontal className="size-5" />} />}>
            <DropdownItem icon={<Copy />}>{t("duplicate")}</DropdownItem>
            <DropdownSeparator />
            <DropdownItem icon={<Trash2 />} tone="danger">{t("delete")}</DropdownItem>
          </Dropdown>

          <Tooltip content={t("tooltip")}>
            <Button variant="ghost" iconStart={<Info className="size-4" />}>{t("tooltipTrigger")}</Button>
          </Tooltip>
        </div>
      </Block>
    </div>
  );
}
