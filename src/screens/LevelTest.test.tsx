import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import type { ReactNode } from "react";
import { LingoProvider, useLingo } from "../store/useLingo";
import tests from "../data/offline/level-test.json";
import LevelTest from "./LevelTest";

vi.mock("../services/tts", () => ({ speak: vi.fn() }));

function Register({
  level,
  children,
}: {
  level: "A1" | "C2";
  children: ReactNode;
}) {
  const { progress, registerUser } = useLingo();
  if (!progress) {
    registerUser("Dana", "עברית", level);
    return null;
  }
  return <>{children}</>;
}

function LevelShown() {
  const { progress } = useLingo();
  return <p data-testid="level">{progress?.currentLevel}</p>;
}

function renderTest(level: "A1" | "C2") {
  return render(
    <LingoProvider>
      <Register level={level}>
        <LevelTest />
        <LevelShown />
      </Register>
    </LingoProvider>,
  );
}

/** Answers every question, right when `right(i)` says so, wrong otherwise. */
function answerAll(right: (i: number) => boolean) {
  tests.A1.questions.forEach((q, i) => {
    const options = screen
      .getAllByRole("button")
      .filter((b) => b.classList.contains("option"));
    const pick = right(i)
      ? q.correctIndex
      : (q.correctIndex + 1) % q.options.length;
    fireEvent.click(options[pick] as HTMLElement);
    fireEvent.click(
      screen.getByText(
        i === tests.A1.questions.length - 1 ? "סיום ✓" : "הבא ←",
      ),
    );
  });
}

beforeEach(() => {
  localStorage.clear();
});

describe("LevelTest", () => {
  it("moves the learner up a level after a passing score", async () => {
    renderTest("A1");
    fireEvent.click(await screen.findByText("להתחיל את המבחן"));
    answerAll((i) => i >= 2); // 18/20
    expect(screen.getByText("18/20 נכון")).toBeInTheDocument();
    expect(screen.getByTestId("level")).toHaveTextContent("A2");
  });

  it("keeps the level and offers a retry after a failing score", async () => {
    renderTest("A1");
    fireEvent.click(await screen.findByText("להתחיל את המבחן"));
    answerAll((i) => i >= 5); // 15/20
    expect(screen.getByText("15/20 נכון")).toBeInTheDocument();
    expect(screen.getByTestId("level")).toHaveTextContent("A1");
    fireEvent.click(screen.getByText("לנסות שוב"));
    expect(screen.getByText("להתחיל את המבחן")).toBeInTheDocument();
  });

  it("says when the level has no test and names the levels that do", async () => {
    renderTest("C2");
    expect(
      await screen.findByText("אין עדיין מבחן לרמה C2"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("מבחן סוף רמה קיים כרגע לרמות A1, A2, B1, B2, C1."),
    ).toBeInTheDocument();
  });
});
