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
  fireEvent.click(screen.getByRole("button", { name: "הוסיפו למבחן" }));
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
    fireEvent.click(screen.getByRole("button", { name: "מחקו את resilient" }));
    expect(screen.queryByText("resilient")).toBeNull();
  });

  it("keeps the quiz disabled until four exam words exist", () => {
    renderExam();
    fill("one", "אחת");
    const quiz = screen.getByRole("button", { name: /חידון על מילות המבחן/ });
    expect((quiz as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText(/הוסיפו עוד 3 מילים/)).toBeTruthy();
  });

  it("runs a multiple-choice quiz over the exam words", () => {
    renderExam();
    fill("one", "אחת");
    fill("two", "שתיים");
    fill("three", "שלוש");
    fill("four", "ארבע");
    fireEvent.click(screen.getByRole("button", { name: /חידון על מילות המבחן/ }));
    expect(screen.getByText(/שאלה 1\/4/)).toBeTruthy();
    expect(screen.getAllByRole("button").filter((b) => b.className.includes("option"))).toHaveLength(4);
  });

  it("shows the countdown for a saved exam date", () => {
    const tomorrow = new Date(Date.now() + 86_400_000);
    const key = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
    renderExam();
    fireEvent.change(screen.getByLabelText("תאריך המבחן"), { target: { value: key } });
    expect(screen.getByText("המבחן מחר")).toBeTruthy();
  });
});
