// What Your Rice Cooker Has Been Waiting to Say
// make.fun bounty entry: writes the rice cooker's one line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic by construction: the line is a constant, so every run
// writes the exact same bytes to /output/entry.txt.
const ENTRY =
  "Seven years on your counter, and you still lift my lid at minute nine like the rice is hiding something. It's steam. It's always steam.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
