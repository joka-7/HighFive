// Lists and marks the words, lessons, questions and passages nobody read in their
// current wording (scripts/content-approval.mjs):
//
//   npm run content:unread -- B1            prints the unread items of a level
//   npm run content:approve -- B1 read.txt  marks the ids listed in a file as read
//
// There is deliberately no "approve all": the file lists what a reader read.

import { readFileSync, writeFileSync } from "node:fs";
import { approve, parseIds, unreadItems } from "./content-approval.mjs";
import { approvedPath, readApproved, shippedItems } from "./shipped-content.mjs";

const [command, level, file] = process.argv.slice(2);
const items = shippedItems(level);
if (command === "unread") {
  for (const item of unreadItems(items, readApproved(level))) console.log(`[${item.id}] ${item.where}: ${item.text}\n`);
} else if (command === "approve" && file) {
  const ids = parseIds(readFileSync(file, "utf8"));
  writeFileSync(approvedPath(level), `${approve(items, readApproved(level), ids).join("\n")}\n`);
  console.log(`${level}: marked ${ids.length} items as read.`);
} else {
  throw new Error("Usage: approve-content.mjs unread <level> | approve <level> <file>");
}
