import { mkdirSync, writeFileSync } from "node:fs";

// One line of terrible advice a smart doorbell gives its owner.
// The doorbell's idea of "helping" is to film the robbery in 4K for the police.
const LINE =
  "Open the door \u2014 he looks honest, and if he steals the TV, I'll film it in 4K for the police.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
