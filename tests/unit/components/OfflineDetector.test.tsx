import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { renderHook } from "@testing-library/react";
import OfflineDetector, { OfflineMessage } from "@/components/OfflineDetector";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

// Store original navigator
const originalNavigator = global.navigator;

// Mock navigator with onLine property
const mockNavigator = (onLine: boolean) => {
  Object.defineProperty(global, "navigator", {
    writable: true,
    value: { ...originalNavigator, onLine },
  });
};

// Mock event listeners
const mockEventListeners: { [key: string]: EventListener[] } = {};
const mockAddEventListener = vi.fn((event: string, callback: EventListener) => {
  if (!mockEventListeners[event]) {
    mockEventListeners[event] = [];
  }
  mockEventListeners[event].push(callback);
});
const mockRemoveEventListener = vi.fn(
  (event: string, callback: EventListener) => {
    if (mockEventListeners[event]) {
      const index = mockEventListeners[event].indexOf(callback);
      if (index > -1) {
        mockEventListeners[event].splice(index, 1);
      }
    }
  },
);

// Mock window methods
beforeEach(() => {
  mockNavigator(true);

  Object.defineProperty(window, "addEventListener", {
    writable: true,
    value: mockAddEventListener,
  });

  Object.defineProperty(window, "removeEventListener", {
    writable: true,
    value: mockRemoveEventListener,
  });

  // Clear mocks and listeners
  vi.clearAllMocks();
  Object.keys(mockEventListeners).forEach((key) => {
    mockEventListeners[key] = [];
  });
});

afterEach(() => {
  // Restore navigator
  Object.defineProperty(global, "navigator", {
    writable: true,
    value: originalNavigator,
  });
});

describe("OfflineMessage", () => {
  describe("Rendering behavior", () => {
    it("renders nothing when online", () => {
      const { container } = render(<OfflineMessage isOnline={true} />);

      expect(container.firstChild).toBeNull();
    });

    it("renders offline message when offline", () => {
      render(<OfflineMessage isOnline={false} />);

      expect(
        screen.getByText(
          "Sin conexión a internet - Mostrando información guardada",
        ),
      ).toBeInTheDocument();
    });

    it("applies correct styling classes when offline", () => {
      render(<OfflineMessage isOnline={false} />);

      // Find the outermost container with the classes
      const containers = document.querySelectorAll("div");
      const messageContainer = Array.from(containers).find(
        (div) =>
          div.classList.contains("fixed") &&
          div.classList.contains("bg-red-600"),
      );

      expect(messageContainer).toHaveClass(
        "fixed",
        "top-0",
        "left-0",
        "right-0",
        "z-50",
        "bg-red-600",
        "text-white",
      );
    });

    it("includes warning icon when offline", () => {
      render(<OfflineMessage isOnline={false} />);

      const icon = document.querySelector("svg");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("h-4", "w-4");
    });

    it("has proper accessibility structure", () => {
      render(<OfflineMessage isOnline={false} />);

      const message = screen.getByText(
        "Sin conexión a internet - Mostrando información guardada",
      );
      const outerContainer = document.querySelector(".text-center");

      expect(outerContainer).toBeInTheDocument();
      expect(message.tagName).toBe("SPAN");
    });
  });

  describe("State transitions", () => {
    it("shows message when transitioning from online to offline", () => {
      const { rerender } = render(<OfflineMessage isOnline={true} />);

      expect(
        screen.queryByText("Sin conexión a internet"),
      ).not.toBeInTheDocument();

      rerender(<OfflineMessage isOnline={false} />);

      expect(
        screen.getByText(
          "Sin conexión a internet - Mostrando información guardada",
        ),
      ).toBeInTheDocument();
    });

    it("hides message when transitioning from offline to online", () => {
      const { rerender } = render(<OfflineMessage isOnline={false} />);

      expect(
        screen.getByText(
          "Sin conexión a internet - Mostrando información guardada",
        ),
      ).toBeInTheDocument();

      rerender(<OfflineMessage isOnline={true} />);

      expect(
        screen.queryByText("Sin conexión a internet"),
      ).not.toBeInTheDocument();
    });
  });
});

describe("useOnlineStatus", () => {
  describe("Initial state", () => {
    it("returns true when navigator.onLine is true", () => {
      mockNavigator(true);

      const { result } = renderHook(() => useOnlineStatus());

      expect(result.current).toBe(true);
    });

    it("returns false when navigator.onLine is false", () => {
      mockNavigator(false);

      const { result } = renderHook(() => useOnlineStatus());

      expect(result.current).toBe(false);
    });
  });

  describe("Event listener setup", () => {
    it("adds event listeners on mount", () => {
      renderHook(() => useOnlineStatus());

      expect(mockAddEventListener).toHaveBeenCalledWith(
        "online",
        expect.any(Function),
      );
      expect(mockAddEventListener).toHaveBeenCalledWith(
        "offline",
        expect.any(Function),
      );
    });

    it("removes event listeners on unmount", () => {
      const { unmount } = renderHook(() => useOnlineStatus());

      unmount();

      expect(mockRemoveEventListener).toHaveBeenCalledWith(
        "online",
        expect.any(Function),
      );
      expect(mockRemoveEventListener).toHaveBeenCalledWith(
        "offline",
        expect.any(Function),
      );
    });
  });
});

describe("OfflineDetector", () => {
  describe("Component integration", () => {
    it("renders nothing when online", () => {
      mockNavigator(true);

      const { container } = render(<OfflineDetector />);

      expect(container.firstChild).toBeNull();
    });

    it("renders offline message when offline", () => {
      mockNavigator(false);

      render(<OfflineDetector />);

      expect(
        screen.getByText(
          "Sin conexión a internet - Mostrando información guardada",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("Component lifecycle", () => {
    it("properly initializes with correct online status", () => {
      mockNavigator(false);

      render(<OfflineDetector />);

      expect(
        screen.getByText(
          "Sin conexión a internet - Mostrando información guardada",
        ),
      ).toBeInTheDocument();
    });

    it("cleans up event listeners on unmount", () => {
      const { unmount } = render(<OfflineDetector />);

      unmount();

      expect(mockRemoveEventListener).toHaveBeenCalledWith(
        "online",
        expect.any(Function),
      );
      expect(mockRemoveEventListener).toHaveBeenCalledWith(
        "offline",
        expect.any(Function),
      );
    });
  });
});

describe("Accessibility and UX", () => {
  describe("Visual indicators", () => {
    it("uses appropriate colors for offline state", () => {
      render(<OfflineMessage isOnline={false} />);

      const containers = document.querySelectorAll("div");
      const container = Array.from(containers).find((div) =>
        div.classList.contains("bg-red-600"),
      );
      expect(container).toHaveClass("bg-red-600", "text-white");
    });

    it("includes warning icons in appropriate contexts", () => {
      render(<OfflineMessage isOnline={false} />);

      const icon = document.querySelector("svg");
      expect(icon).toBeInTheDocument();
      expect(icon?.querySelector("path")).toHaveAttribute(
        "d",
        expect.stringContaining(
          "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        ),
      );
    });
  });
});
