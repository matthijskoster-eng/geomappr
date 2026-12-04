import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axeViolations } from "../../../tests/axe";
import { renderWithIntl } from "../../../tests/intl";
import {
  Badge,
  Button,
  Card,
  Dropdown,
  DropdownItem,
  IconButton,
  Input,
  Modal,
  ModalClose,
  NavBar,
  ProgressBar,
  Tooltip,
} from ".";

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/maps",
  Link: ({ href, ...props }: { href: string } & Record<string, unknown>) => <a href={`/nl${href}`} {...props} />,
}));

describe("Button", () => {
  it("is standaard een type=button met primaire stijl", () => {
    render(<Button>Start</Button>);
    const b = screen.getByRole("button", { name: "Start" });
    expect(b).toHaveAttribute("type", "button");
    expect(b).toHaveClass("bg-action", "h-11");
  });

  it("blokkeert en meldt laden", async () => {
    const onClick = vi.fn();
    render(<Button loading loadingLabel="Bezig met laden" onClick={onClick}>Opslaan</Button>);
    const b = screen.getByRole("button");
    expect(b).toBeDisabled();
    expect(b).toHaveAttribute("aria-busy", "true");
    expect(b).toHaveAccessibleName(/Opslaan\s*Bezig met laden/);
    await userEvent.click(b);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("kan een link renderen met knopstijl", () => {
    render(<Button asChild variant="secondary"><a href="https://example.org/quiz">Quiz</a></Button>);
    expect(screen.getByRole("link", { name: "Quiz" })).toHaveClass("border-line-strong");
  });

  it("IconButton heeft een toegankelijke naam en 44px tikdoel", () => {
    render(<IconButton label="Inzoomen" icon={<svg />} />);
    expect(screen.getByRole("button", { name: "Inzoomen" })).toHaveClass("size-11");
  });
});

describe("Input", () => {
  it("koppelt label, hint en fout", () => {
    render(<Input label="Klascode" hint="Zes tekens" error="Bestaat niet" />);
    const input = screen.getByLabelText("Klascode");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Zes tekens Bestaat niet");
  });

  it("heeft geen toegankelijkheidsfouten", async () => {
    const { container } = render(<Input label="Naam" hint="Hulp" error="Fout" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Badge en Card", () => {
  it("rendert tone-klassen", () => {
    render(<Badge tone="success">Afgerond</Badge>);
    expect(screen.getByText("Afgerond")).toHaveClass("bg-success-subtle", "text-success-fg");
  });

  it("Card gebruikt de surface-tokens", () => {
    render(<Card data-testid="c">x</Card>);
    expect(screen.getByTestId("c")).toHaveClass("bg-surface", "border-line", "rounded-lg");
  });
});

describe("ProgressBar", () => {
  it("geeft progressbar-semantiek en begrenst de waarde", () => {
    render(<ProgressBar label="Voortgang quiz" value={25} max={20} valueText="20 van 20" />);
    const bar = screen.getByRole("progressbar", { name: "Voortgang quiz" });
    expect(bar).toHaveAttribute("aria-valuenow", "20");
    expect(bar).toHaveAttribute("aria-valuetext", "20 van 20");
  });
});

describe("Modal", () => {
  it("opent, houdt focus binnen en sluit met Esc", async () => {
    const user = userEvent.setup();
    renderWithIntl(
      <Modal
        trigger={<Button>Stoppen</Button>}
        title="Quiz stoppen?"
        closeLabel="Sluiten"
        footer={<ModalClose asChild><Button>Annuleren</Button></ModalClose>}
      >
        Tekst
      </Modal>,
    );
    await user.click(screen.getByRole("button", { name: "Stoppen" }));
    const dialog = screen.getByRole("dialog", { name: "Quiz stoppen?" });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    expect(within(dialog).getByRole("button", { name: "Sluiten" })).toBeInTheDocument();
    expect(await axeViolations(dialog)).toEqual([]);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Stoppen" })).toHaveFocus();
  });
});

describe("Dropdown", () => {
  it("opent met het toetsenbord en voert een actie uit", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderWithIntl(
      <Dropdown trigger={<Button>Acties</Button>}>
        <DropdownItem onSelect={onSelect}>Dupliceren</DropdownItem>
      </Dropdown>,
    );
    screen.getByRole("button", { name: "Acties" }).focus();
    await user.keyboard("{Enter}");
    const item = await screen.findByRole("menuitem", { name: "Dupliceren" });
    await user.click(item);
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("Tooltip", () => {
  it("verschijnt bij toetsenbordfocus", async () => {
    renderWithIntl(
      <Tooltip content="Uitleg">
        <Button>Info</Button>
      </Tooltip>,
    );
    await act(async () => screen.getByRole("button", { name: "Info" }).focus());
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Uitleg");
  });
});

describe("NavBar", () => {
  const labels = { home: "Naar start", nav: "Hoofdnavigatie", openMenu: "Menu openen", closeMenu: "Menu sluiten" };
  const items = [
    { href: "/practice", label: "Oefenen" },
    { href: "/maps", label: "Kaarten" },
  ];

  it("markeert de huidige pagina", () => {
    render(<NavBar labels={labels} items={items} />);
    const nav = screen.getByRole("navigation", { name: "Hoofdnavigatie" });
    const current = within(nav).getAllByRole("link", { name: "Kaarten" })[0];
    expect(current).toHaveAttribute("aria-current", "page");
  });

  it("klapt het mobiele menu uit en in", async () => {
    const user = userEvent.setup();
    render(<NavBar labels={labels} items={items} />);
    const toggle = screen.getByRole("button", { name: "Menu openen" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Menu sluiten" })).toHaveAttribute("aria-expanded", "true");
  });

  it("heeft geen toegankelijkheidsfouten", async () => {
    const { container } = render(<NavBar labels={labels} items={items} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
