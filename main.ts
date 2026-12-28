// First to pass: CSV column count — make.fun entry.
//
// Reads UTF-8 CSV text and prints, for each line, how many fields it
// holds (one integer per line). Fields are separated by commas that
// sit outside double-quoted sections: a double quote opens a quoted
// section until the next double quote, and inside a quoted section a
// doubled double-quote ("") is one literal quote and does not close
// the section. Field count = commas outside quotes + 1, so an empty
// line counts as 1.
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, extname, join } from "node:path";

// Count fields on one line with a single left-to-right scan.
function countFields(line: string): number {
  let commas = 0;
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        i++; // escaped literal quote: consume both, stay in quotes
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      commas++;
    }
  }
  return commas + 1;
}

function countAll(text: string): string {
  if (text.length === 0) return "";
  const lines = text.split("\n");
  // A trailing newline ends the last line; it does not add an extra
  // empty line. Interior empty lines are kept.
  if (lines[lines.length - 1] === "") lines.pop();
  return lines
    .map((line) => (line.endsWith("\r") ? line.slice(0, -1) : line)) // CRLF
    .map((line) => String(countFields(line)))
    .join("\n");
}

// Dual-channel I/O: files under $MAKEFUN_INPUT_DIR (default /input)
// when present, otherwise stdin. File mode also mirrors the result to
// entry.txt, output.txt and a same-named .out in the output dir.
function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  let inputFile: string | null = null;
  if (existsSync(inputDir)) {
    const files = readdirSync(inputDir)
      .filter((name) => {
        try {
          return statSync(join(inputDir, name)).isFile();
        } catch {
          return false;
        }
      })
      .sort();
    inputFile =
      files.find((name) => extname(name).toLowerCase() === ".in") ??
      files[0] ??
      null;
  }

  if (inputFile !== null) {
    const text = readFileSync(join(inputDir, inputFile), "utf8");
    const result = countAll(text);
    const payload = result.length > 0 ? result + "\n" : "";
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), payload, "utf8");
    writeFileSync(join(outputDir, "output.txt"), payload, "utf8");
    const stem = basename(inputFile, extname(inputFile));
    writeFileSync(join(outputDir, stem + ".out"), payload, "utf8");
    if (result.length > 0) console.log(result);
  } else {
    const text = readFileSync(0, "utf8");
    const result = countAll(text);
    if (result.length > 0) console.log(result);
  }
}

main();
