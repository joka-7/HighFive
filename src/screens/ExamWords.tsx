import { useState, type FormEvent } from "react";
import { useLingo } from "../store/useLingo";
import { speak } from "../services/tts";

// Words the learner types in for an upcoming exam. They are ordinary saved
// words flagged `isExam`, so they enter the spaced-repetition queue at once.
export default function ExamWords() {
  const { progress, savedWords, isWordSaved, toggleSaveWord } = useLingo();
  const [word, setWord] = useState("");
  const [translation, setTranslation] = useState("");
  const [example, setExample] = useState("");
  const [error, setError] = useState<string | null>(null);

  const examWords = savedWords.filter((w) => w.isExam);

  function submit(e: FormEvent) {
    e.preventDefault();
    const cleanWord = word.trim();
    const cleanTranslation = translation.trim();
    if (!cleanWord || !cleanTranslation) {
      setError("יש למלא את המילה ואת התרגום.");
      return;
    }
    // toggleSaveWord would delete a word that is already saved.
    if (isWordSaved(cleanWord)) {
      setError("המילה הזו כבר שמורה אצלך.");
      return;
    }
    toggleSaveWord({
      word: cleanWord,
      translation: cleanTranslation,
      example: example.trim(),
      partOfSpeech: "",
      definition: "",
      level: progress?.currentLevel ?? "A1",
      isExam: true,
    });
    setWord("");
    setTranslation("");
    setExample("");
    setError(null);
  }

  return (
    <div>
      <form className="card" onSubmit={submit}>
        <h2 className="center">הוספת מילה למבחן</h2>
        <label className="field">
          <span>מילה באנגלית</span>
          <input
            className="input"
            lang="en"
            dir="ltr"
            value={word}
            onChange={(e) => setWord(e.target.value)}
          />
        </label>
        <label className="field">
          <span>תרגום</span>
          <input
            className="input"
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
          />
        </label>
        <label className="field">
          <span>משפט לדוגמה (לא חובה)</span>
          <input
            className="input"
            lang="en"
            dir="ltr"
            value={example}
            onChange={(e) => setExample(e.target.value)}
          />
        </label>
        {error && (
          <p className="muted" role="alert">
            {error}
          </p>
        )}
        <button className="btn mt-3" type="submit">
          הוסף למבחן
        </button>
      </form>

      {examWords.length === 0 ? (
        <div className="card center">
          <p className="muted">עוד לא הוספת מילים למבחן. הן יופיעו כאן ובחזרה היומית.</p>
        </div>
      ) : (
        examWords.map((w) => (
          <div className="card" key={w.id}>
            <div className="word-head">
              <div className="word-en" lang="en">
                {w.word}
              </div>
              <div className="icon-row">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`השמע את המילה ${w.word}`}
                  onClick={() => speak(w.word)}
                >
                  <span aria-hidden="true">🔊</span>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`מחק את ${w.word}`}
                  onClick={() => toggleSaveWord(w)}
                >
                  <span aria-hidden="true">🗑️</span>
                </button>
              </div>
            </div>
            <p className="mt-word">
              <strong>תרגום:</strong> {w.translation}
            </p>
            {w.example && <div className="word-example">💬 {w.example}</div>}
          </div>
        ))
      )}
    </div>
  );
}
