import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import type { ReactNode } from "react";
import { LingoProvider, useLingo } from "../store/useLingo";
import ExamWords from "./ExamWords";

function Register({ children }: { children: ReactNode }) {
  const { progress, registerUser } = useLingo();
  if (!progress) {
    registerUser("Dana", "עברית", "A1");
    return null;
  }
  return <>{children}</>;
}

function DueCount() {
  const { dueWords } = useLingo();
  return <output aria-label="due">{dueWords().length}</output>;
}

function renderExam() {
  return render(
    <LingoProvider>
      <Register>
        <ExamWords />
        <DueCount />
      </Register>
    </LingoProvider>,
  );
}

function fill(word: string, translation: string) {
  fireEvent.change(screen.getByLabelText("מילה באנגלית"), { target: { value: word } });
  fireEvent.change(screen.getByLabelText("תרגום"), { target: { value: translation } });
  fireEvent.click(screen.getByRole("button", { name: "הוסף למבחן" }));
}

describe("ExamWords", () => {
  beforeEach(() => localStorage.clear());

  it("adds a typed word, lists it, and queues it for review", () => {
    renderExam();
    fill("  resilient ", "עמיד");
    expect(screen.getByText("resilient")).toBeTruthy();
    expect(screen.getByLabelText("due").textContent).toBe("1");
  });

  it("rejects a missing translation", () => {
    renderExam();
    fill("resilient", "  ");
    expect(screen.getByRole("alert").textContent).toContain("יש למלא");
    expect(screen.queryByText("resilient")).toBeNull();
  });

  it("rejects a duplicate instead of deleting the saved word", () => {
    renderExam();
    fill("resilient", "עמיד");
    fill("Resilient", "עמיד");
    expect(screen.getByRole("alert").textContent).toContain("כבר שמורה");
    expect(screen.getAllByText("resilient")).toHaveLength(1);
  });

  it("removes an exam word", () => {
    renderExam();
    fill("resilient", "עמיד");
    fireEvent.click(screen.getByRole("button", { name: "מחק את resilient" }));
    expect(screen.queryByText("resilient")).toBeNull();
  });
});
