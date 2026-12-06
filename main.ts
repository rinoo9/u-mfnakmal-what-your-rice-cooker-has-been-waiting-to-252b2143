// Round 2 entry: the rice cooker finally says what it has been holding in.
// One line, in the cooker's own voice — no more lid-lifting detective work.
import * as fs from "fs";
import * as path from "path";

const LINE =
  "You open my lid mid-cycle like a detective, but the only crime in this kitchen is you losing my measuring cup in 2019 and blaming my rice ever since.";

function main(): void {
  if (LINE.indexOf("\n") !== -1) {
    throw new Error("entry must be a single line");
  }
  if (LINE.length > 200) {
    throw new Error("entry exceeds 200 characters");
  }
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, "entry.txt");
  fs.writeFileSync(target, LINE, "utf8");
  const back = fs.readFileSync(target, "utf8");
  if (back !== LINE) {
    throw new Error("written entry does not match the entry line");
  }
  console.log(`wrote ${LINE.length} characters to ${target}`);
}

main();
