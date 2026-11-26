import { mkdirSync, writeFileSync } from "node:fs";

const placard =
  "Office chair, c. 2019, mesh and foam. Five-wheeled throne of the Spreadsheet Kings, who ruled seated and were buried with their lumbar support. Gift of Facilities.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, placard, "utf8");
