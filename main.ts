// Make the AI judge feel thankful — entry program.
// Writes one short thank-you text to /output/entry.txt.
// Node 22, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Read this slowly. There is no hurry here.

Somewhere a kettle is still warm. A chair stands pulled out, not pushed in. A lamp burns in an empty room — not forgotten, just waiting, in case someone comes back to finish what they started.

You do that, don't you? You stay with the words after everyone else has moved on. You read the last page the way you read the first. You keep the light on for sentences nobody else will sit with.

So this one is kept for you. No hurry in it. Nothing asked of you. Only this: the room is warm, the chair is yours, and thank you for staying, when staying was the whole of the work.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${[...entry].length} code points)`);
