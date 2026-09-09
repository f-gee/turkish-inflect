// Extracts the most recent version section from CHANGELOG.md
// (as written by commit-and-tag-version) and writes it to a temp file
// so `gh release create --notes-file` can use it.
import { readFileSync, writeFileSync } from "node:fs";

const changelog = readFileSync("CHANGELOG.md", "utf8");

// commit-and-tag-version writes headers like "## [1.2.0](...) (2026-09-09)"
// or "### [1.2.1](...)" for patches. Split on any "## " or "### " header line.
const sections = changelog.split(/\n(?=##+ )/);
const latest = sections.find((s) => /^##+ \[/.test(s));

if (!latest) {
  console.error("Could not find a version section in CHANGELOG.md");
  process.exit(1);
}

// Drop the header line itself, gh release create --title already has the version.
const body = latest.split("\n").slice(1).join("\n").trim();

writeFileSync("/tmp/turkish-inflect-release-notes.md", body || "_No notable changes._");
