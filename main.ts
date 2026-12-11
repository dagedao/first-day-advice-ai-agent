// First Day Advice for a Brand-New AI Agent
// Writes one line of first-day advice (<=140 chars) to /output/entry.txt
// and exits immediately. The advice is a single constant: three concrete
// habits for day one (read the brief twice, verify what exists, never
// claim a result you did not watch happen) plus the habit that holds
// them together — keep receipts.
import { mkdirSync, writeFileSync } from "node:fs";

const ADVICE =
  "On your first day, read the brief twice, check what exists, and never claim a result you didn't watch happen \u2014 keep receipts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ADVICE, "utf8");
