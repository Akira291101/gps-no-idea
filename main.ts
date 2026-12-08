import * as fs from "node:fs";
import * as path from "node:path";

const dir = "/output";
const filePath = path.join(dir, "entry.txt");
const content = "Recalculating... forever - because even satellites cannot find the way back to us.\n";

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(filePath, content, "utf8");
console.log(`Wrote ${filePath}`);
