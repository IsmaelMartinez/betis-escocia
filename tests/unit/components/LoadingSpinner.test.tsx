import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import LoadingSpinner from "@/components/LoadingSpinner";

describe("LoadingSpinner", () => {
  describe("Basic rendering", () => {
    it("renders without crashing", () => {
      render(<LoadingSpinner />);

      expect(screen.getByText("Cargando...")).toBeInTheDocument();
    });

    it("renders with default props", () => {
      render(<LoadingSpinner />);

      const spinner = screen.getByLabelText("Cargando...");
      expect(spinner).toBeInTheDocument();
      expect(spinner).toHaveClass("h-8", "w-8"); // md size by default
      expect(screen.getByText("Cargando...")).toBeInTheDocument();
    });

    it("renders with custom label", () => {
      render(<LoadingSpinner label="Loading custom..." />);

      expect(screen.getByText("Loading custom...")).toBeInTheDocument();
      expect(screen.getByLabelText("Loading custom...")).toBeInTheDocument();
    });

    it("hides label when label is empty", () => {
      render(<LoadingSpinner label="" />);

      expect(screen.queryByText(/Loading|Cargando/)).not.toBeInTheDocument();
    });

    it("hides label when label is null", () => {
      render(<LoadingSpinner label={null as any} />);

      expect(screen.queryByText(/Loading|Cargando/)).not.toBeInTheDocument();
    });
  });

  describe("Size variations", () => {
    it("renders small size correctly", () => {
      render(<LoadingSpinner size="sm" />);

      const spinner = screen.getByLabelText("Cargando...");
      expect(spinner).toHaveClass("h-4", "w-4");
    });

    it("renders medium size correctly", () => {
      render(<LoadingSpinner size="md" />);

      const spinner = screen.getByLabelText("Cargando...");
      expect(spinner).toHaveClass("h-8", "w-8");
    });

    it("renders large size correctly", () => {
      render(<LoadingSpinner size="lg" />);

      const spinner = screen.getByLabelText("Cargando...");
      expect(spinner).toHaveClass("h-12", "w-12");
    });
  });

  describe("Styling and classes", () => {
    it("applies default spinner classes", () => {
      render(<LoadingSpinner />);

      const spinner = screen.getByLabelText("Cargando...");
      expect(spinner).toHaveClass(
        "animate-spin",
        "rounded-full",
        "border-4",
        "border-gray-300",
        "border-t-betis-green",
      );
    });

    it("applies custom className", () => {
      render(<LoadingSpinner className="custom-class" />);

      const container = screen.getByText("Cargando...").closest("div");
      expect(container).toHaveClass("custom-class");
    });

    it("applies correct container classes", () => {
      render(<LoadingSpinner />);

      const container = screen.getByText("Cargando...").closest("div");
      expect(container).toHaveClass(
        "flex",
        "flex-col",
        "items-center",
        "justify-center",
      );
    });

    it("applies correct label styling", () => {
      render(<LoadingSpinner />);

      const label = screen.getByText("Cargando...");
      expect(label).toHaveClass("mt-2", "text-sm", "text-gray-600");
    });
  });

  describe("Accessibility", () => {
    it("has proper aria-label", () => {
      render(<LoadingSpinner label="Loading data" />);

      expect(screen.getByLabelText("Loading data")).toBeInTheDocument();
    });

    it("maintains accessibility with default label", () => {
      render(<LoadingSpinner />);

      expect(screen.getByLabelText("Cargando...")).toBeInTheDocument();
    });

    it("uses semantic text element for label", () => {
      render(<LoadingSpinner />);

      const label = screen.getByText("Cargando...");
      expect(label.tagName).toBe("P");
    });
  });

  describe("Component structure", () => {
    it("renders spinner and label in correct order", () => {
      const { container } = render(<LoadingSpinner />);

      const children = container.firstChild?.childNodes;
      expect(children).toHaveLength(2);

      // First child should be the spinner div
      const spinner = children?.[0] as HTMLElement;
      expect(spinner).toHaveClass("animate-spin");

      // Second child should be the label p
      const label = children?.[1] as HTMLElement;
      expect(label.tagName).toBe("P");
    });

    it("renders only spinner when no label", () => {
      const { container } = render(<LoadingSpinner label="" />);

      const children = container.firstChild?.childNodes;
      expect(children).toHaveLength(1);
      expect(children?.[0] as HTMLElement).toHaveClass("animate-spin");
    });
  });
});
