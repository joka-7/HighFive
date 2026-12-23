import { useEffect, useState } from "react";
import { useLingo } from "../store/useLingo";
import { LEVEL_TEST_LEVELS, loadLevelTest, passMark } from "../data/levelTest";
import { nextLevel } from "../utils/levelProgress";
import type { GemQuestion } from "../types";
import QuizRunner from "../components/QuizRunner";
import Spinner from "../components/Spinner";

type Stage = { kind: "intro" } | { kind: "running"; attempt: number } | { kind: "done"; score: number };

export default function LevelTest() {
  const { progress, passLevelTest } = useLingo();
  // The level being tested is fixed when the screen opens: passing moves the
  // learner up, and the result must stay on screen rather than load the next test.
  const [level] = useState(() => progress?.currentLevel ?? "A1");
  const [questions, setQuestions] = useState<GemQuestion[] | null | undefined>(undefined);
  const [stage, setStage] = useState<Stage>({ kind: "intro" });

  useEffect(() => {
    let active = true;
    loadLevelTest(level)
      .then((q) => {
        if (active) setQuestions(q);
      })
      .catch(() => {
        if (active) setQuestions(null);
      });
    return () => {
      active = false;
    };
  }, [level]);

  if (questions === undefined) return <Spinner label="מכין את המבחן..." />;

  if (questions === null) {
    return (
      <div className="card center">
        <h2>אין עדיין מבחן לרמה {level}</h2>
        <p className="muted">מבחן סוף רמה קיים כרגע לרמות {LEVEL_TEST_LEVELS.join(", ")}.</p>
      </div>
    );
  }

  const total = questions.length;
  const needed = passMark(total);
  const upcoming = nextLevel(level);

  if (stage.kind === "intro") {
    return (
      <div className="card">
        <h2>מבחן סוף רמה {level}</h2>
        <p>
          {total} שאלות על הדקדוק והמילים של כל הרמה. כדי לעבור צריך {needed} תשובות נכונות
          {upcoming ? `, ואז עולים לרמה ${upcoming}` : ""}.
        </p>
        <p className="muted">כדאי לעשות את המבחן בסוף הקורס של הרמה. אפשר לנסות שוב כמה פעמים שרוצים.</p>
        <button className="btn mt-3" onClick={() => setStage({ kind: "running", attempt: 1 })}>
          להתחיל את המבחן
        </button>
      </div>
    );
  }

  if (stage.kind === "done") {
    const passed = stage.score >= needed;
    return (
      <div className="celebrate">
        <div className="big">{passed ? "🏆" : "💪"}</div>
        <h2>
          {stage.score}/{total} נכון
        </h2>
        {passed ? (
          <p>{upcoming ? `עברתם את המבחן! עליתם לרמה ${upcoming}.` : "עברתם את המבחן!"}</p>
        ) : (
          <>
            <p>צריך {needed} תשובות נכונות כדי לעבור. כדאי לחזור על השיעורים ולנסות שוב.</p>
            <button className="btn mt-3" onClick={() => setStage({ kind: "intro" })}>
              לנסות שוב
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <QuizRunner
      key={stage.attempt}
      questions={questions}
      onFinish={(score) => {
        if (score >= needed) passLevelTest(level);
        setStage({ kind: "done", score });
      }}
    />
  );
}
