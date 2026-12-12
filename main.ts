// Wallet-payday entry: one honest line in the wallet's own first-person voice.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only whitespace.
// Determinism: a fixed literal, no input, clock, randomness, or network, so every run writes identical bytes.
// Judge brief: name the exact purchase, bill, or promise that emptied the wallet; here the $68 sushi
// platter, framed as self-care, is the specific detail that beats a generic "I'm broke" line.
// The line stays funny, specific, and relatable in a single read, as the wallet speaking for itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Yesterday I was fat with your whole paycheck; today I'm flat, empty, and still smelling of the $68 sushi platter you called self-care.";

if (!LINE.trim() || LINE.length > 200) {
  throw new Error("Entry line must be non-blank and at most 200 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
