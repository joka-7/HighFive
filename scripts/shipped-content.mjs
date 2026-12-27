// Reads the shipped content and its approved lists, for the content checks.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { approvableItems, parseIds } from "./content-approval.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OFFLINE = join(ROOT, "src", "data", "offline");

export const readJson = (file) => JSON.parse(readFileSync(join(OFFLINE, file), "utf8"));

export const approvedPath = (level) => join(ROOT, "scripts", "content", "approved", `${level.toLowerCase()}.txt`);

export const readApproved = (level) => new Set(parseIds(readFileSync(approvedPath(level), "utf8")));

/** Every word, lesson, question and written passage the app ships at `level`. */
export function shippedItems(level) {
  const quarters = [1, 2, 3, 4].map((q) => readJson(`${level.toLowerCase()}.q${q}.json`));
  const all = (kind) => quarters.flatMap((quarter) => quarter[kind]);
  const levelTest = readJson("level-test.json")[level];
  const curated = (kind) => readJson(`${level.toLowerCase()}.${kind}.curated.json`);
  return approvableItems(
    { vocabulary: all("vocabulary"), lessons: all("lessons"), quizzes: all("quizzes") },
    levelTest,
    { readings: curated("reading"), listenings: curated("listening"), speaking: curated("speaking") },
  );
}
