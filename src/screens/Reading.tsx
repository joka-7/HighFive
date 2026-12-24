import { useCallback, useEffect, useMemo, useState } from "react";
import { useLingo } from "../store/useLingo";
import { generateReading } from "../services/content";
import type { GemReading } from "../types";
import QuizRunner from "../components/QuizRunner";
import Spinner from "../components/Spinner";
import { speak } from "../services/tts";
import { loadDailyCache, saveDailyCache } from "../utils/dailyCache";
import { addedDefinition } from "../utils/vocabulary";

const CACHE_KEY = "high5.reading_today.v5";

export default function Reading() {
  const { progress, isWordSaved, toggleSaveWord, completeQuiz, learnedWords, courseDay } = useLingo();
  const level = progress?.currentLevel ?? "A1";
  // A stable string key rather than depending on the `learnedWords` object
  // directly — that object gets a new identity every time a word is saved
  // (e.g. from this screen's own glossary), which used to re-run `load()`
  // below and reset the reading mid-article (phase/open glossary/showHe all
  // snapped back). Same pattern already used in Listening.tsx/Speaking.tsx.
  const learnedKey = useMemo(
    () => Object.keys(learnedWords).sort().join(","),
    [learnedWords],
  );
  const [reading, setReading] = useState<GemReading | null>(null);
  const [loading, setLoading] = useState(false);
  const [phase, setPhase] = useState<"read" | "quiz" | "done">("read");
  const [open, setOpen] = useState<string | null>(null);
  const [showHe, setShowHe] = useState(true);

  const load = useCallback(
    (force = false) => {
      setLoading(true);
      setPhase("read");
      setOpen(null);
      setShowHe(true);
      if (!force) {
        const cached = loadDailyCache<GemReading>(CACHE_KEY, `${level}:day${courseDay}`);
        if (cached) {
          setReading(cached);
          setLoading(false);
          return;
        }
      }
      generateReading(
        level,
        learnedKey ? learnedKey.split(",") : [],
        courseDay,
      )
        .then((r) => {
          setReading(r);
          saveDailyCache(CACHE_KEY, `${level}:day${courseDay}`, r);
        })
        .catch(() => setReading(null))
        .finally(() => setLoading(false));
    },
    [level, learnedKey, courseDay],
  );

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <Spinner label="טוען קטע קריאה..." />;

  if (!reading) {
    return (
      <div className="card center">
        <h2>לא הצלחנו לטעון קטע קריאה</h2>
        <button className="btn mt-3" onClick={() => load(true)}>
          נסו שוב 🔄
        </button>
      </div>
    );
  }

  if (phase === "done") {
    return (
      <div className="celebrate">
        <div className="big">📖</div>
        <h2>כל הכבוד!</h2>
        <p className="muted">סיימתם את קטע הקריאה.</p>
        <button className="btn accent mt-3" onClick={() => load(true)}>
          קטע חדש 🔄
        </button>
      </div>
    );
  }

  if (phase === "quiz") {
    return (
      <QuizRunner
        questions={reading.questions}
        onFinish={(score) => {
          completeQuiz(level, "Reading", score, reading.questions.length);
          setPhase("done");
        }}
      />
    );
  }

  return (
    <div>
      <div className="card">
        <div className="row-between">
          <h3 className="m-0">{reading.title}</h3>
          <button
            className="icon-btn"
            title="הקראה"
            aria-label="הקריאו את הקטע"
            onClick={() => speak(reading.text)}
          >
            <span aria-hidden="true">🔊</span>
          </button>
        </div>
        <pre className="explanation-text ltr mt-2_5" lang="en">
          {reading.text}
        </pre>
        {reading.textHe ? (
          <>
            <button className="btn ghost small mt-2" onClick={() => setShowHe((s) => !s)}>
              {showHe ? "הסתירו תרגום מלא" : "הציגו תרגום מלא"}
            </button>
            {showHe && (
              <pre className="explanation-text mt-2">
                {reading.textHe}
              </pre>
            )}
          </>
        ) : (
          <p className="muted mt-2">תרגום מלא לא זמין לקטע זה.</p>
        )}
      </div>

      <div className="card">
        <span className="tag">מילים חשובות — לחצו לתרגום</span>
        <div className="chip-row mt-2_5">
          {reading.glossary.map((w) => (
            <button
              key={w.word}
              className="level-pill ltr-only" lang="en"
              onClick={() => setOpen(open === w.word ? null : w.word)}
            >
              {w.word}
            </button>
          ))}
        </div>
        {open &&
          (() => {
            const w = reading.glossary.find((g) => g.word === open);
            if (!w) return null;
            return (
              <div className="explanation mt-3">
                <div className="row-between">
                  <strong className="ltr-only" lang="en">
                    {w.word} <span className="pos">{w.partOfSpeech}</span>
                  </strong>
                  <button
                    className="icon-btn"
                    aria-label={`השמיעו את המילה ${w.word}`}
                    onClick={() => speak(w.word)}
                  >
                    <span aria-hidden="true">🔊</span>
                  </button>
                </div>
                <p className="my-sm">
                  <strong>תרגום:</strong> {[w.translation, addedDefinition(w)].filter(Boolean).join(" — ")}
                </p>
                <button
                  className="btn small accent"
                  onClick={() =>
                    toggleSaveWord({
                      word: w.word,
                      partOfSpeech: w.partOfSpeech,
                      definition: w.definition,
                      example: w.example,
                      translation: w.translation,
                      level,
                    })
                  }
                >
                  {isWordSaved(w.word) ? "⭐ נשמר — הסירו" : "☆ שמרו לחזרה (+10)"}
                </button>
              </div>
            );
          })()}
      </div>

      <button className="btn" onClick={() => setPhase("quiz")}>
        לשאלות הבנה ←
      </button>
    </div>
  );
}
