import type { GemWord, SkillType } from "../types";
import { speak } from "../services/tts";
import { addedDefinition } from "../utils/vocabulary";

const SKILL_LABEL: Record<SkillType, string> = {
  receptive: "להבנה (קריאה ושמיעה)",
  productive: "לשימוש פעיל (דיבור וכתיבה)",
};

/** "Band II · לשימוש פעיל", from whichever curriculum tags the word has. */
function curriculumLabel(word: GemWord): string {
  return [word.band && `Band ${word.band}`, word.skillType && SKILL_LABEL[word.skillType]].filter(Boolean).join(" · ");
}

interface Props {
  word: GemWord;
  saved: boolean;
  onToggleSave: () => void;
}

export default function WordCard({ word, saved, onToggleSave }: Props) {
  const definition = addedDefinition(word);
  return (
    <div className="card">
      <div className="word-head">
        <div>
          <div className="word-en" lang="en">{word.word}</div>
          <div className="pos">{word.partOfSpeech}</div>
          {curriculumLabel(word) && <div className="pos">{curriculumLabel(word)}</div>}
        </div>
        <div className="icon-row">
          <button
            className="icon-btn"
            title="השמיעו"
            aria-label={`השמיעו את המילה ${word.word}`}
            onClick={() => speak(word.word)}
          >
            <span aria-hidden="true">🔊</span>
          </button>
          <button
            className="icon-btn"
            title={saved ? "הסירו מהשמורים" : "שמרו מילה (+10)"}
            aria-label={saved ? `הסירו את ${word.word} מהשמורים` : `שמרו את ${word.word}`}
            aria-pressed={saved}
            onClick={onToggleSave}
          >
            <span aria-hidden="true">{saved ? "⭐" : "☆"}</span>
          </button>
        </div>
      </div>

      <p className="mt-word">
        <strong>תרגום:</strong> {word.translation}
      </p>
      {definition && <p className="muted my-tight">{definition}</p>}
      {word.wordFamily && (
        <p className="muted fs-13 my-tight">
          <strong>משפחת מילים:</strong> <span lang="en">{word.wordFamily}</span>
        </p>
      )}
      {word.contextNote && <p className="muted fs-13 my-tight">💡 {word.contextNote}</p>}
      <div className="word-example" onClick={() => speak(word.example)}>
        💬 {word.example}
      </div>
    </div>
  );
}
