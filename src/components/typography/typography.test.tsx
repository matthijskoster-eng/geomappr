import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axeViolations } from "../../../tests/axe";
import { Heading } from "./Heading";
import { Text } from "./Text";

describe("Heading", () => {
  it("rendert het juiste kopniveau", () => {
    render(<Heading level={2}>Europa</Heading>);
    expect(screen.getByRole("heading", { level: 2, name: "Europa" })).toHaveClass("text-h2");
  });

  it("kan visueel kleiner zijn dan het semantische niveau", () => {
    render(<Heading level={1} size={3}>Quiz</Heading>);
    const h = screen.getByRole("heading", { level: 1 });
    expect(h).toHaveClass("text-h3");
    expect(h).not.toHaveClass("text-h1");
  });
});

describe("Text", () => {
  it("gebruikt standaard body en de standaard tekstkleur", () => {
    render(<Text>Hallo</Text>);
    const el = screen.getByText("Hallo");
    expect(el.tagName).toBe("P");
    expect(el).toHaveClass("text-body", "text-fg");
  });

  it("ondersteunt variant, toon en element", () => {
    render(<Text as="span" variant="caption" tone="error">Fout</Text>);
    const el = screen.getByText("Fout");
    expect(el.tagName).toBe("SPAN");
    expect(el).toHaveClass("text-caption", "text-error-fg");
  });

  it("heeft geen toegankelijkheidsfouten", async () => {
    const { container } = render(
      <main>
        <Heading level={1}>Titel</Heading>
        <Text tone="muted">Inleiding</Text>
      </main>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
