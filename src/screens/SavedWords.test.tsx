import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import type { ReactNode } from "react";
import { LingoProvider, useLingo } from "../store/useLingo";
import SavedWords from "./SavedWords";

function Seed({ children }: { children: ReactNode }) {
  const { progress, registerUser, toggleSaveWord } = useLingo();
  if (!progress) {
    registerUser("Dana", "עברית", "A1");
    return null;
  }
  if (!localStorage.getItem("seeded")) {
    localStorage.setItem("seeded", "1");
    const base = { partOfSpeech: "", definition: "", example: "", level: "A1" } as const;
    toggleSaveWord({ ...base, word: "apple", translation: "תפוח" });
    toggleSaveWord({ ...base, word: "resilient", translation: "עמיד", isExam: true });
    return null;
  }
  return <>{children}</>;
}

describe("SavedWords exam filter", () => {
  beforeEach(() => localStorage.clear());

  it("shows only exam words when the exam filter is selected", () => {
    render(
      <LingoProvider>
        <Seed>
          <SavedWords />
        </Seed>
      </LingoProvider>,
    );
    expect(screen.getByText("apple")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "למבחן" }));
    expect(screen.queryByText("apple")).toBeNull();
    expect(screen.getByText("resilient")).toBeTruthy();
  });
});
