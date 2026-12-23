import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import QuizRunner from "./QuizRunner";

vi.mock("../services/tts", () => ({ speak: vi.fn() }));

const question = {
  question: 'Choose the right word: "This box is ___."',
  options: ["light", "heavy", "dangerous", "retired"],
  correctIndex: 1,
  explanation: "heavy = כבד.",
};

describe("QuizRunner", () => {
  it.each([
    ["a question with a Hebrew hint shows it before answering", { ...question, hintHe: "הקופסה הזו כבדה." }, 1],
    ["a question without a hint shows none", question, 0],
  ])("%s", (_name, q, expected) => {
    render(<QuizRunner questions={[q]} onFinish={vi.fn()} />);
    expect(screen.queryAllByText("הקופסה הזו כבדה.")).toHaveLength(expected);
  });
});
