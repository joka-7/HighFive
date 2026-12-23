import { useEffect, useRef, useState } from "react";
import type { GemQuestion } from "../types";
import { speak } from "../services/tts";
import { isAIReady } from "../services/ai";
import { translateQuestion } from "../services/content";
import type { GemQuestionTranslation } from "../utils/aiSchemas";

interface Props {
  questions: GemQuestion[];
  onFinish: (score: number) => void;
}

// Some bundled offline questions have questionHe/optionsHe that are just a
// copy of the English text (a content-generation gap, not a translation) —
// showing that as a "translation" is worse than not offering one at all.
function realTranslation(en: string, he: string | undefined): string | undefined {
  if (!he) return undefined;
  return he.trim().toLowerCase() === en.trim().toLowerCase() ? undefined : he;
}

// Shared multiple-choice runner used by both the Daily Lesson and the Practice
// Quiz. Reveals correctness + Hebrew explanation after each answer.
export default function QuizRunner({ questions, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showHe, setShowHe] = useState(false);
  const [aiTranslation, setAiTranslation] = useState<GemQuestionTranslation | null>(null);
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Cancel an in-flight translation request if the quiz moves on (new
  // question, finished) or unmounts before it resolves.
  useEffect(() => () => abortRef.current?.abort(), []);

  const q = questions[index];
  const isLast = index === questions.length - 1;
  const staticQuestionHe = realTranslation(q.question, q.questionHe);
  const staticOptionsHe = q.optionsHe?.map((he, i) => realTranslation(q.options[i], he));
  const hasStaticHe = Boolean(staticQuestionHe) || Boolean(staticOptionsHe?.some(Boolean));

  // Prefer the bundled (instant, offline) translation; only fall back to an
  // on-demand AI call when this specific question doesn't actually have one.
  const questionHe = staticQuestionHe ?? aiTranslation?.question;
  const optionsHe = staticOptionsHe ?? aiTranslation?.options;

  // The question's translation is purely opt-in via the toggle, any time.
  // The answer options' translations are never shown up front (that would
  // give away hints before choosing) — they only appear once the user has
  // committed to an answer, regardless of the toggle.
  const revealQuestionHe = showHe;
  const revealOptionsHe = selected !== null;

  // A new question invalidates any cached AI translation for the previous
  // one, and cancels a still-in-flight translation request for it.
  useEffect(() => {
    abortRef.current?.abort();
    setAiTranslation(null);
    setShowHe(false);
    setTranslateError(null);
  }, [index]);

  function choose(i: number) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correctIndex) setScore((s) => s + 1);
  }

  function next() {
    if (isLast) {
      onFinish(score);
      return;
    }
    setIndex((n) => n + 1);
    setSelected(null);
  }

  async function toggleHe() {
    if (showHe) {
      setShowHe(false);
      return;
    }
    if (hasStaticHe || aiTranslation) {
      setShowHe(true);
      return;
    }
    if (!isAIReady()) {
      setTranslateError("התרגום דורש הגדרת ספק AI (⚙️ הגדרות).");
      return;
    }
    setTranslateError(null);
    setTranslating(true);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const t = await translateQuestion(q.question, q.options, controller.signal);
      setAiTranslation(t);
      setShowHe(true);
    } catch {
      setTranslateError("לא הצלחנו לתרגם כרגע. נסו שוב.");
    } finally {
      setTranslating(false);
    }
  }

  return (
    <div>
      <div className="progress-dots">
        {questions.map((_, i) => (
          <span
            key={i}
            className={`dot ${i < index ? "done" : i === index ? "current" : ""}`}
          />
        ))}
      </div>

      <div className="card">
        <div className="row-between">
          <span className="tag">
            שאלה {index + 1}/{questions.length}
          </span>
          <div className="flex-row gap-1">
            <button
              className="btn ghost small"
              disabled={translating}
              onClick={toggleHe}
            >
              {translating ? "…" : showHe ? "הסתירו תרגום" : "הציגו תרגום"}
            </button>
            <button
              className="icon-btn"
              title="השמיעו"
              aria-label="השמיעו את השאלה"
              onClick={() => speak(q.question)}
            >
              <span aria-hidden="true">🔊</span>
            </button>
          </div>
        </div>
        {q.hintHe && <p className="muted my-quiz-he">{q.hintHe}</p>}
        <h3 className="ltr" lang="en">{q.question}</h3>
        {revealQuestionHe && questionHe && (
          <p className="muted my-quiz-he">{questionHe}</p>
        )}
        {translateError && (
          <p className="muted my-quiz-he">{translateError}</p>
        )}

        {q.options.map((opt, i) => {
          let cls = "option";
          if (selected !== null) {
            if (i === q.correctIndex) cls += " correct";
            else if (i === selected) cls += " wrong";
          }
          return (
            <button
              key={i}
              className={`${cls} ltr`}
              disabled={selected !== null}
              onClick={() => choose(i)}
            >
              {opt}
              {revealOptionsHe && optionsHe?.[i] && (
                <span className="muted opt-he">
                  {optionsHe[i]}
                </span>
              )}
            </button>
          );
        })}

        {selected !== null && (
          <>
            <div className="explanation" role="status" aria-live="polite">
              {selected === q.correctIndex ? "✅ נכון! " : "❌ לא מדויק. "}
              {q.explanation}
            </div>
            <button className="btn" onClick={next}>
              {isLast ? "סיום ✓" : "הבא ←"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
