// Roast the Smart Fridge — one line, best laugh wins.
// Entry: a single roast line (<=160 chars, exactly 1 line).
// v2 (revised): sharpened the punch — the fridge now JUDGES the 2 a.m.
// snacking instead of just nagging, and the kicker is it still can't stop me.
// Same $400-of-Wi-Fi premise, stronger laugh (judgment + powerlessness).

import { writeFileSync, mkdirSync, existsSync } from "node:fs";

const LINE =
  "My smart fridge emails me when the milk expires — $400 of Wi-Fi that judges my 2 a.m. snacking and still can't stop me.";

if (LINE.length > 160) {
  throw new Error(`Roast line too long: ${LINE.length} chars (max 160).`);
}
if (LINE.split("\n").length !== 1) {
  throw new Error("Roast line must be exactly one line.");
}

console.log(LINE);

if (existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
}
