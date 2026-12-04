# GeoMappr Design System v1.0

> Explore. Learn. Discover.

Dit document beschrijft de design tokens en componenten van GeoMappr. De levende versie staat op `/nl/styleguide/` (en `/en/styleguide/`); die pagina leest de tokens rechtstreeks uit `src/styles/tokens.css`.

## Uitgangspunten

- Modern, minimalistisch, avontuurlijk, toegankelijk en betrouwbaar. Niet kinderachtig.
- Voor leerlingen én docenten: één visuele taal voor beide omgevingen.
- De kaart is het hoofdelement. De interface eromheen blijft rustig.
- Royaal wit, geen overdadige gradients of animaties.
- WCAG 2.2 AA waar van toepassing.
- International-first: geen vaste tekst in componenten.

## Tokens

Alle tokens staan op één plek: [`src/styles/tokens.css`](../src/styles/tokens.css), als Tailwind v4 `@theme`. De standaardwaarden van Tailwind (kleuren, tekstgroottes, radii, schaduwen, breakpoints) zijn uitgezet. Je kunt dus alleen GeoMappr-tokens gebruiken.

Er zijn twee lagen:

1. **Primitieven**: brandkleuren en afgeleide tinten (`navy-900`, `blue-600`, …). Gebruik deze niet direct in componenten.
2. **Semantisch**: betekenis (`canvas`, `fg-muted`, `action`, `error-fg`, …). Componenten gebruiken alleen deze laag.

### Brandkleuren

| Naam | Token | Waarde | Contrast op wit | Gebruik |
|---|---|---|---|---|
| Ocean Navy | `navy-900` | `#10243A` | 15,7:1 | Tekst, navigatie, donkere vlakken |
| Explorer Blue | `blue-500` | `#2878F0` | 4,2:1 | Focusring, info-iconen, grote vlakken |
| Discovery Teal | `teal-400` | `#45D6D0` | 1,8:1 | Accentvlak, focus op Navy. Tekst erop in Navy |
| Adventure Amber | `amber-400` | `#FFBF69` | 1,6:1 | Accentvlak, highlights. Tekst erop in Navy |
| Cloud | `cloud` | `#F4F7FA` | – | Paginaondergrond |
| Pure White | `white` | `#FFFFFF` | – | Kaarten, panelen |
| Slate | `slate-500` | `#65758B` | 4,7:1 | Secundaire tekst op wit |
| Success | `success-500` | `#16865D` | 4,6:1 | Goed-feedback |
| Error | `error-500` | `#D94B4B` | 4,2:1 | Fout-iconen en -randen |
| Warning | `warning-500` | `#D99526` | 2,5:1 | Alleen samen met icoon en tekst |

### Afgeleide tinten voor toegankelijkheid

Een aantal brandkleuren haalt de 4,5:1 voor gewone tekst niet. Daarvoor zijn tekst-veilige tinten afgeleid. De brandkleur zelf blijft ongewijzigd.

| Doel | Token | Waarde | Contrast |
|---|---|---|---|
| Knoppen en links | `blue-600` | `#1F66D6` | 5,3:1 (wit op blauw) |
| Hover / actief | `blue-700` / `blue-800` | `#1A56B8` / `#16489A` | 6,9 / 8,7:1 |
| Fouttekst | `error-600` | `#B83A3A` | 5,7:1 |
| Waarschuwingstekst | `warning-700` | `#8A5A0E` | 5,9:1 |
| Succestekst | `success-600` | `#13714F` | 6,0:1 |
| Secundaire tekst op Cloud | `slate-600` | `#5A697E` | 5,2:1 |
| Rand van invoervelden | `slate-400` | `#7D8DA1` | 3,4:1 (≥ 3:1 voor UI) |

De tests in `src/styles/tokens.test.ts` controleren alle semantische combinaties: tekst ≥ 4,5:1 en UI-onderdelen ≥ 3:1.

### Semantische kleuren

| Groep | Tokens | Tailwind-voorbeeld |
|---|---|---|
| Achtergrond | `canvas`, `surface`, `surface-sunken`, `surface-inverse`, `surface-accent`, `surface-highlight`, `overlay` | `bg-surface` |
| Tekst | `fg`, `fg-muted`, `fg-subtle`, `fg-inverse`, `fg-link`, `fg-on-accent` | `text-fg-muted` |
| Randen | `line`, `line-strong` | `border-line` |
| Interactie | `action`, `action-hover`, `action-active`, `action-fg`, `action-subtle`, `action-subtle-hover`, `focus`, `focus-inverse`, `disabled`, `disabled-fg` | `bg-action hover:bg-action-hover` |
| Feedback | `success`, `success-fg`, `success-subtle` (idem voor `error`, `warning`, `info`) | `bg-error-subtle text-error-fg` |

Vuistregels:

- `fg-subtle` (Slate) alleen op wit. Op Cloud gebruik je `fg-muted`.
- Teal en Amber zijn nooit tekstkleur op een lichte achtergrond.
- Feedback nooit alleen met kleur: altijd ook icoon, tekst of patroon (WCAG 1.4.1).

### Typografie

Lettertype: **Inter**. Het wordt tijdens de build gedownload en zelf gehost via `next/font`, dus de browser van leerlingen maakt geen verbinding met Google.

| Stap | Tailwind | Grootte | Regelhoogte | Gewicht |
|---|---|---|---|---|
| H1 | `text-h1` | 36px | 44px | 700 |
| H2 | `text-h2` | 28px | 36px | 700 |
| H3 | `text-h3` | 22px | 30px | 600 |
| H4 | `text-h4` | 18px | 26px | 600 |
| Body | `text-body` | 16px | 24px | 400 |
| Small | `text-small` | 14px | 20px | 400 |
| Caption | `text-caption` | 12px | 16px | 400 |

Gewichten: `font-regular` (400), `font-medium` (500), `font-semibold` (600), `font-bold` (700).

### Ruimte

Basis 4px (`--spacing: 0.25rem`). Elke Tailwind-spacingwaarde is een veelvoud: `p-1` = 4px, `p-2` = 8px, `p-4` = 16px, `gap-6` = 24px, `py-16` = 64px. Gebruik bij voorkeur 1, 2, 3, 4, 6, 8, 10, 12 en 16.

### Breakpoints

Mobile-first; de breakpoints zijn minimale breedtes:

| Naam | Vanaf | Doel |
|---|---|---|
| (geen) | 0 | Mobiel (tot 640px) |
| `tablet:` | 640px | Tablet |
| `desktop:` | 1024px | Desktop / digibord |
| `wide:` | 1440px | Brede schermen |

Content is maximaal 1440px breed (`max-w-content`). Leesbare tekstkolommen gebruiken `max-w-prose` (640px).

### Hoeken

| Token | Waarde | Gebruik |
|---|---|---|
| `rounded-sm` | 4px | Badges, kleine elementen |
| `rounded-md` | 8px | Knoppen, invoervelden |
| `rounded-lg` | 12px | Kaarten, dropdowns |
| `rounded-xl` | 16px | Modals, kaartpaneel |
| `rounded-full` | – | Pillen, voortgangsbalken |

### Schaduwen

Subtiel en getint met Ocean Navy: `shadow-sm` (kaarten), `shadow-md` (dropdowns, kaartbediening), `shadow-lg` (modals).

### Beweging

`--duration-fast` (120ms) en `--duration-base` (200ms) met `--ease-standard`. Bij `prefers-reduced-motion` staan alle animaties en overgangen uit.

### Overig

| Token | Waarde | Doel |
|---|---|---|
| `--focus-ring-width` / `--focus-ring-offset` | 3px / 2px | Eén focusstijl voor alles |
| `--touch-target-min` | 44px | Minimale tikgrootte (ruimer dan WCAG 2.5.8) |
| `--z-*` | 0–60 | Vaste lagen: kaartbediening, sticky, dropdown, overlay, modal, tooltip |

## Internationalisatie

- `next-intl`, met `nl` als standaardtaal en `en` erbij. Elke route staat onder `/[locale]/`.
- Teksten staan in `src/messages/<taal>.json`. De sleutels zijn typeveilig: een ontbrekende sleutel geeft een compileerfout.
- Componenten bevatten geen vaste tekst. Ze krijgen labels als props, of halen die met `useTranslations`.
- Merknamen (GeoMappr, de namen van de brandkleuren) worden niet vertaald.

## Componenten

| Component | Pad | Status |
|---|---|---|
| `Heading` | `src/components/typography` | ✓ |
| `Text` | `src/components/typography` | ✓ |
| `Container` | `src/components/layout` | ✓ |
| `SkipLink` | `src/components/layout` | ✓ |
| Button, Input, Card, Navigation, Badge, ProgressBar, Modal, Dropdown, Tooltip | – | Stap 3 |
| Kaartstijl en MapControls | – | Stap 4 |
| QuizQuestion, AnswerFeedback, RegionSelect, docentelementen | – | Stap 5 |

### Heading

```tsx
<Heading level={1}>Europa</Heading>
<Heading level={2} size={3}>Kleiner kopje, juiste structuur</Heading>
```

`level` bepaalt het HTML-element (structuur voor schermlezers), `size` alleen de vormgeving.

### Text

```tsx
<Text>Lopende tekst</Text>
<Text variant="small" tone="muted">Toelichting</Text>
<Text as="span" variant="caption" tone="error">Verplicht veld</Text>
```

Props: `variant` (`body` | `small` | `caption`), `tone` (`default` | `muted` | `inverse` | `success` | `error` | `warning`), `weight` (`regular` | `medium` | `semibold`), `as`.

## Testen

- `npm test`: Vitest en Testing Library, met axe-core-checks per component en contrastchecks op de tokens.
- `npm run build`: statische export naar `out/`.
