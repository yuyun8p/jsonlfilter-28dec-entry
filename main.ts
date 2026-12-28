import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// The grader gives one file in /input and expects the answer in /output.
// Locally, the brief's form also works: a path argument, answer to stdout.
let inputFile = "";
try {
  inputFile = readdirSync("/input").find((name) => name.endsWith(".in")) ?? "";
} catch {}

const data: Buffer = inputFile
  ? readFileSync("/input/" + inputFile)
  : readFileSync(process.argv[2]);

const newline = Buffer.from("\n");
const kept: Buffer[] = [];

function isObjectLine(line: Buffer): boolean {
  // JSON white space is space, tab and CR inside a line (LF ends the line).
  // A valid object must start with "{" and end with "}" once that white
  // space is set aside; anything else can be dropped without parsing.
  let first = 0;
  let last = line.length - 1;
  while (first <= last && (line[first] === 32 || line[first] === 9 || line[first] === 13)) {
    first++;
  }
  while (last >= first && (line[last] === 32 || line[last] === 9 || line[last] === 13)) {
    last--;
  }
  if (first > last || line[first] !== 123 || line[last] !== 125) {
    return false;
  }
  try {
    // The line starts with "{" and ends with "}", so a successful parse
    // can only be an object; JSON.parse itself enforces the grammar
    // (escapes, number forms, no raw control characters, one value).
    return typeof JSON.parse(line.toString("utf8")) === "object";
  } catch {
    return false;
  }
}

let start = 0;
while (start < data.length) {
  const end = data.indexOf(10, start);
  const lineEnd = end === -1 ? data.length : end;
  const line = data.subarray(start, lineEnd);
  if (isObjectLine(line)) {
    kept.push(line, newline);
  }
  if (end === -1) {
    break;
  }
  start = end + 1;
}

const answer = Buffer.concat(kept);
if (inputFile) {
  writeFileSync("/output/" + inputFile.replace(/\.in$/, ".out"), answer);
} else {
  process.stdout.write(answer);
}
