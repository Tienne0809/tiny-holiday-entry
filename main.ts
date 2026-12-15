import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry program: writes one invented tiny holiday
// (name plus a one-line way to celebrate it today) to
// /output/entry.txt, falling back to ./output/entry.txt when
// /output is not writable (local runs). No input, no network,
// no randomness.
const entry = `Almost Day: pick one thing you almost did today — almost called, almost started — shrink it to two minutes, and do it before bed.`;

function writeTo(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}

try {
  writeTo("/output");
} catch {
  writeTo(join(process.cwd(), "output"));
}
