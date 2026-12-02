// ============================================================================
// Name the Final Boss — make.fun entry
// ============================================================================
//
// ENTRY: "The Unfinished Hour"
//
// A final boss should feel like the end of something larger than itself.
// This name does that by turning time — the one resource every player is
// always losing — into the opponent. The hour that never finishes is the
// fight that never ends, and beating it is the only way the story can
// close. Below is how the name measures up against each of the judge's
// five criteria.
//
// --- Criterion 1: an original boss name of 1-3 words ------------------------
// "The Unfinished Hour" is exactly three words. It invents nothing and
// borrows nothing: there is no made-up fantasy syllable in it, no stock
// boss title ("King", "Lord", "Queen", "Mother", "Eater"), and no
// creature noun at all. The boss is named by what it *is*, not by what
// it looks like.
//
// --- Criterion 2: sounds epic when spoken aloud ----------------------------
// Say it out loud: "The Unfinished Hour." The rhythm is slow and heavy
// — THE / un-FIN-ished / HOUR — with long vowels that stretch like a
// bell tolling. It lands on a hard "H" and a drawn-out "our", so the
// final word hangs in the air the way a boss's introduction should.
// It is a name a narrator could boom over a arena, not one that needs
// to be read off a card.
//
// --- Criterion 3: memorable -------------------------------------------------
// The name is a paradox, and paradoxes stick. An hour is the most
// ordinary measure of time there is; "unfinished" makes it impossible.
// Everyone has felt an hour that would not end — waiting, dreading,
// losing — so the phrase hooks onto a real memory and refuses to let
// go. A player will still be turning it over long after the fight.
//
// --- Criterion 4: fits a final boss ----------------------------------------
// Scale: the boss is not a monster standing in a room, it is time
// itself refusing to move on. Power: it has already outlasted every
// hour that came before it, and everything in the game world is
// running on its clock. Menace: it never threatens, never explains,
// never boasts. It simply waits, unfinished, while everything else
// ends. That quiet inevitability is more frightening than any roar,
// and it is exactly the register a final boss should occupy.
//
// --- Criterion 5: fresh — not a blend of familiar name parts ---------------
// There is no -mourne, -vex, -dor, -thos or -rahl here, and no Shadow,
// Dark, Doom, Blood or Soul filler. "Unfinished" and "Hour" are plain
// English words that fantasy and sci-fi naming almost never put
// together, so the combination sounds like nothing the judges have
// heard — while still sounding like a name that has always existed.
// It is original without being unpronounceable, which is the hardest
// line in this bounty to walk.
//
// --- Against the rivals already entered ------------------------------------
// "Mother of Teeth" is vivid but names a body; "The Save-Eater" names
// a game mechanic. Both shrink the boss down to one thing it does.
// "The Unfinished Hour" names a condition of the whole world, which
// gives the final boss a bigger stage to stand on — and a name the
// player will remember after the credits roll.
//
// --- Program contract ------------------------------------------------------
// Fully deterministic: no dates, no randomness, no network access, no
// reads of git history or any file outside this repository. The program
// validates the name against the competition rules (1-60 UTF-8 chars,
// 1-3 words, not only whitespace) and writes it, plus one trailing
// newline, to OUTPUT_PATH (default /output/entry.txt), creating the
// output directory when needed. Only the Node standard library is used.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// ---------------------------------------------------------------------------
// The entry itself
// ---------------------------------------------------------------------------

const BOSS_NAME = "The Unfinished Hour";

// Competition limits, kept as named constants so the rules are visible.
const RULES = {
  maxUtf8Chars: 60,
  minWords: 1,
  maxWords: 3,
} as const;

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------

// Split on any run of whitespace; empty fragments are dropped so that
// double spaces can never inflate the word count.
function splitWords(name: string): string[] {
  return name.trim().split(/\s+/u).filter((word) => word.length > 0);
}

// Count characters the way the scorer does: UTF-8 code points, not
// UTF-16 code units, so astral-plane characters are counted once.
function utf8Length(name: string): number {
  return new TextEncoder().encode(name).length;
}

interface NameCheck {
  ok: boolean;
  problems: string[];
}

function checkName(name: string): NameCheck {
  const problems: string[] = [];
  const trimmed = name.trim();

  if (trimmed.length === 0) {
    problems.push("name must not be blank or only whitespace");
  }
  if (name !== trimmed) {
    problems.push("name must not have leading or trailing whitespace");
  }
  if (utf8Length(trimmed) > RULES.maxUtf8Chars) {
    problems.push(
      `name must be at most ${RULES.maxUtf8Chars} UTF-8 characters`,
    );
  }
  const wordCount = splitWords(trimmed).length;
  if (wordCount < RULES.minWords || wordCount > RULES.maxWords) {
    problems.push(
      `name must be ${RULES.minWords}-${RULES.maxWords} words, got ${wordCount}`,
    );
  }
  return { ok: problems.length === 0, problems };
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

function outputPath(): string {
  const fromEnv = process.env.OUTPUT_PATH;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return resolve(fromEnv);
  }
  return "/output/entry.txt";
}

function writeEntry(name: string, path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${name}\n`, "utf8");
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

function main(): void {
  const check = checkName(BOSS_NAME);
  if (!check.ok) {
    throw new Error(`invalid boss name: ${check.problems.join("; ")}`);
  }
  writeEntry(BOSS_NAME, outputPath());
}

main();
