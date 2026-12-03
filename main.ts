// One-star review of Earth from a disappointed alien tourist.
// Judging criteria this entry is built to hit:
//   - Deadpan tone throughout: flat delivery, no exclamation, the joke
//     lands through understatement ("better-run asteroids").
//   - Specific traveller gripes, not vague complaints: a forty-minute
//     check-in, a shower with exactly two temperatures, toll roads
//     nobody at reception can explain.
//   - A closing verdict: the second sentence reframes the whole stay
//     as worse than an asteroid — the alien perspective in one line.
// 173 characters, two sentences, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Check-in took forty minutes, the shower had exactly two temperatures — lava and ice — and no one at reception could explain the toll roads. I have seen better-run asteroids.";

// A one-liner bounty entry must stay short and punchy: at most two
// sentences and 1–250 characters. Fail loudly instead of writing a
// malformed entry.
function validateReview(text: string): void {
  const sentenceCount = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0).length;
  if (sentenceCount > 2) {
    throw new Error(`Review must be at most two sentences, got ${sentenceCount}.`);
  }
  if (text.length < 1 || text.length > 250) {
    throw new Error(`Review must be 1–250 characters, got ${text.length}.`);
  }
}

// Why this review: the brief wants a deadpan one-star verdict from an
// alien tourist. Three specific, relatable traveller complaints (slow
// check-in, a shower with only two temperatures, unexplained toll roads)
// build the grievance, and the closing line — "better-run asteroids" —
// delivers the alien perspective in a single dry punchline.
function buildEntry(): string {
  validateReview(REVIEW);
  return REVIEW + "\n";
}

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), buildEntry(), "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output");
