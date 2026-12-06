// What Your Rice Cooker Has Been Waiting to Say
// Writes the rice cooker's long-overdue complaint to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

// Entry is one line, 137 chars. Verified by read-back.
const ENTRY =
  "I've cooked 4,000 meals for you and never once got a thank-you. The only thing you ever say to me is 'hurry up' while I steam in silence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
