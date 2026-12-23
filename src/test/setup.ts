import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

// jsdom has no IntersectionObserver, matchMedia or scrolling.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

/** Media queries that should match in the current test. */
export const matchingQueries = new Set<string>();

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: matchingQueries.has(query),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }));
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  cleanup();
  matchingQueries.clear();
  window.localStorage.clear();
  document.documentElement.className = "";
  vi.unstubAllGlobals();
});
