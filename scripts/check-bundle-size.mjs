// Fails when the browser JavaScript grows past the budget. Run after `pnpm build`.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const ASSETS_DIR = ".output/public/assets";
const BYTES_PER_KB = 1024;
// All client chunks, gzipped. Raise it only on purpose, in the same PR as the
// code that needs it.
const BUDGET_KB = 240;

const files = (await readdir(ASSETS_DIR)).filter((file) =>
  file.endsWith(".js"),
);

const gzippedSizes = await Promise.all(
  files.map(
    async (file) => gzipSync(await readFile(join(ASSETS_DIR, file))).length,
  ),
);
const totalBytes = gzippedSizes.reduce((sum, size) => sum + size, 0);

const totalKb = totalBytes / BYTES_PER_KB;
const summary = `Client JS: ${totalKb.toFixed(1)} KB gzipped in ${files.length} files (budget ${BUDGET_KB} KB)`;

if (totalKb > BUDGET_KB) {
  console.error(`${summary}: over budget`);
  process.exit(1);
}

console.log(summary);
