// One Line: The Funniest Excuse for Being Late — make.fun one-liner entry.
// Final line: tournament winner (14 candidates, see DOSSIER.md) — specific,
// absurd, deadpan; politeness itself is the cause of the lateness.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my elevator stopped at every floor for one man carrying a single chair, and by floor nine, asking him why felt ruder than arriving late.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
