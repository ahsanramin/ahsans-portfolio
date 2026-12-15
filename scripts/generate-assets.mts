// Materialises the binary brand/project assets before every build.
//
// The image bytes live in `assets.json` as base64 data (not code) so they can
// be committed as text and recreated locally and on Vercel by the prebuild
// step. This script is TypeScript; `prebuild` compiles it with the project's
// own TypeScript compiler and runs the output with Node.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface AssetManifest {
  /** Base64-encoded image bytes, keyed by content hash. */
  blobs: Record<string, string>;
  /** Output path -> blob key for the bundled brand/project images. */
  files: Record<string, string>;
  /** Output path -> blob key, written after `files` (supplied portrait set). */
  overrides: Record<string, string>;
}

const rootDir: string = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath: string = join(rootDir, "scripts", "assets.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as AssetManifest;

function writeAsset(relativePath: string, blobKey: string): void {
  const base64: string | undefined = manifest.blobs[blobKey];
  if (!base64) {
    throw new Error(`Missing asset blob "${blobKey}" for ${relativePath}`);
  }
  const destination: string = join(rootDir, relativePath);
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, Buffer.from(base64, "base64"));
}

for (const [relativePath, blobKey] of Object.entries(manifest.files)) {
  writeAsset(relativePath, blobKey);
}
for (const [relativePath, blobKey] of Object.entries(manifest.overrides)) {
  writeAsset(relativePath, blobKey);
}

console.log(
  "Brand assets generated:",
  Object.keys(manifest.files).length + Object.keys(manifest.overrides).length,
);
