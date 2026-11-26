// The GPS Swears It Was a Shortcut — make.fun entry.
//
// The program has one job: write the GPS's own excuse, in its own voice,
// for sending the driver down the wrong road, as a single line of plain
// text at /output/entry.txt. The line is fixed and deterministic, so every
// run of the program produces exactly the same text.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: defensive, smug, blaming the map — with the fresh detail of
// a cul-de-sac, and a turn the reader does not see coming: the GPS follows
// the map exactly the way the driver follows the GPS.
const LINE =
  "In my defence, the map called this cul-de-sac a shortcut, and I follow the map the way you follow me: blindly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
