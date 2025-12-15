#!/usr/bin/env node

// vibe-coded by chatGPT:
// https://chatgpt.com/share/693e8ed0-c2b0-8009-830f-c64fa8c0379c

const fs = require("fs");
const strip = require("./index");

// remove node + script path
const args = process.argv.slice(2);

// helper
function help() {
  console.error(`Usage:
  strip-js input.html
  strip-js input.html output.html
  cat input.html | strip-js

Removes <script> tags and inline JavaScript handlers.
Output is written to stdout unless an output file is specified.`);
  process.exit(1);
}

// reject options (strip-js never supported them)
if (args.some(a => a.startsWith("-"))) {
  help();
}

// CASE 1: one argument → input file, stdout
if (args.length === 1) {
  const input = fs.readFileSync(args[0], "utf8");
  process.stdout.write(strip(input, { preserveDoctypes: true }));
  process.exit(0);
}

// CASE 2: two arguments → input file, output file
if (args.length === 2) {
  const input = fs.readFileSync(args[0], "utf8");
  fs.writeFileSync(args[1], strip(input, { preserveDoctypes: true }), "utf8");
  process.exit(0);
}

// CASE 3: no args, but stdin is piped/redirection
if (args.length === 0 && !process.stdin.isTTY) {
  let data = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", chunk => data += chunk);
  process.stdin.on("end", () => {
    process.stdout.write(strip(data, { preserveDoctypes: true }));
  });
  process.exit(0);
}

// anything else
help();
