// NusaData entrypoint: hand the site in.
//
// Copies app/ and screenshots/ from this repository into the output
// directory (MAKEFUN_OUTPUT_DIR, or /output outside the grader) and writes
// /output/dossier.json with buildDossier from the kit's vendored library.
// Node 22 standard library only; no network, no environment secrets.

import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// The gate's caps for this bounty (RULES.txt): 3-4 screenshots at most
// 256 KiB each, app/ at most 993 entries and 16 MiB, dossier text 160 KiB.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
} as const;

function isPngOrJpeg(bytes: Uint8Array): boolean {
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const jpg = [0xff, 0xd8, 0xff];
  return png.every((b, i) => bytes[i] === b) || jpg.every((b, i) => bytes[i] === b);
}

function checkShots(dir: string): string[] {
  const names = readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && !e.name.startsWith("."))
    .map((e) => e.name)
    .sort();
  if (names.length < 3 || names.length > 4) {
    throw new Error(`screenshots/ holds ${names.length} images, need 3 or 4`);
  }
  for (const name of names) {
    const bytes = new Uint8Array(readFileSync(join(dir, name)));
    if (bytes.length > 262144) throw new Error(`screenshots/${name} is ${bytes.length} bytes, over 256 KiB`);
    if (!isPngOrJpeg(bytes)) throw new Error(`screenshots/${name} is neither PNG nor JPEG`);
  }
  return names;
}

function copyTree(src: string, dst: string): void {
  for (const entry of readdirSync(src, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const from = join(src, entry.name);
    const to = join(dst, entry.name);
    if (entry.isDirectory()) {
      mkdirSync(to, { recursive: true });
      copyTree(from, to);
    } else if (entry.isFile()) {
      cpSync(from, to);
    } else {
      throw new Error(`refusing to copy non-regular entry ${from}`);
    }
  }
}

function deliver(): void {
  const appDir = join(REPO_ROOT, "app");
  const shotsDir = join(REPO_ROOT, "screenshots");
  if (!existsSync(join(appDir, "index.html"))) throw new Error("app/index.html is missing");
  if (!lstatSync(appDir).isDirectory()) throw new Error("app/ is not a directory");
  const shots = checkShots(shotsDir);

  mkdirSync(join(OUTPUT_DIR, "app"), { recursive: true });
  mkdirSync(join(OUTPUT_DIR, "screenshots"), { recursive: true });
  copyTree(appDir, join(OUTPUT_DIR, "app"));
  copyTree(shotsDir, join(OUTPUT_DIR, "screenshots"));

  // Build the dossier twice: the grader runs this program twice and both
  // runs must write the same bytes, so prove it here before writing.
  const dossier = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  const again = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  if (again.length !== dossier.length || !again.every((b, i) => b === dossier[i])) {
    throw new Error("buildDossier is not deterministic across two calls");
  }
  writeFileSync(join(OUTPUT_DIR, "dossier.json"), dossier);

  // Re-read what was written and confirm it is exactly what the library wrote.
  const written = new Uint8Array(readFileSync(join(OUTPUT_DIR, "dossier.json")));
  if (written.length !== dossier.length || !written.every((b, i) => b === dossier[i])) {
    throw new Error("dossier.json on disk differs from buildDossier output");
  }
  console.log(`delivered app/ + ${shots.length} screenshots to ${OUTPUT_DIR} (dossier.json ${written.length} bytes)`);
}

deliver();
