import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PageHeader from "@/components/layout/PageHeader";

describe("PageHeader", () => {
  it("puts the title on a white card over the tartan", () => {
    const { container } = render(
      <PageHeader eyebrow="Desde 2010" title="Historia" lede="Resumen" />,
    );
    expect(container.querySelector("section.bg-tartan")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Historia",
    );
    expect(screen.getByText("Desde 2010")).toBeInTheDocument();
    expect(screen.getByText("Resumen")).toBeInTheDocument();
  });

  it("shows an optional second card beside the title", () => {
    render(
      <PageHeader title="Clasificación" aside={<p>Posición Betis 5º</p>} />,
    );
    expect(screen.getByText("Posición Betis 5º")).toBeInTheDocument();
  });
});
