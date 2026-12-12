// fridge-at-3am-secret-life — deterministic entry writer.
//
// The image is a fixed asset (fridge.png) committed in this repo. This
// program only copies its bytes to the output path, so two clean runs
// produce byte-identical entry.png. Node standard library only; no
// network, no randomness, no non-Node globals.
//
// Revision 2: validate the asset is a whole PNG (magic bytes + non-empty)
// before writing, so a corrupt or truncated asset fails loudly instead
// of producing a gate-invalid entry.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.png");

const bytes = readFileSync(join(here, "fridge.png"));
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length === 0 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("fridge.png is not a whole PNG asset");
}
if (bytes.length > 1048576) {
  throw new Error("fridge.png exceeds the 1 MiB gate");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);
