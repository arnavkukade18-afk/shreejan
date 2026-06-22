#!/usr/bin/env node
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const distClient = join(root, "dist", "client");
const distServer = join(root, "dist", "server");

async function run() {
  // 1. Find and import the TanStack Start manifest.
  const serverFiles = await readdir(distServer);
  const manifestFile = serverFiles.find((f) =>
    f.startsWith("_tanstack-start-manifest_v-"),
  );

  if (!manifestFile) {
    throw new Error(
      "Could not find TanStack Start manifest in dist/server. Did the build complete successfully?",
    );
  }

  const manifestPath = join(distServer, manifestFile);
  const manifestModule = await import(manifestPath);
  const manifestFn =
    manifestModule.default || manifestModule.tsrStartManifest;
  if (typeof manifestFn !== "function") {
    throw new Error("TanStack Start manifest does not export a function.");
  }

  const manifest = manifestFn();
  const clientEntry = manifest.clientEntry;

  if (!clientEntry) {
    throw new Error("TanStack Start manifest missing clientEntry.");
  }

  // 2. Find the hashed CSS file.
  const assetFiles = await readdir(join(distClient, "assets"));
  const cssFile = assetFiles.find((f) => /^styles-.*\.css$/.test(f));

  // 3. Build the HTML shell.
  const title = "Shreejan Study Centre — Best Study Library in Shegaon";
  const description = "Shegaon's premium abhyasika for UPSC, MPSC, NEET, JEE aspirants.";

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="author" content="Shreejan Study Centre" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <link rel="icon" href="/favicon.ico" />
    ${cssFile ? `<link rel="stylesheet" href="/assets/${cssFile}" />` : ""}
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="${clientEntry}"></script>
  </body>
</html>
`;

  await writeFile(join(distClient, "index.html"), html, "utf-8");
  console.log("Generated dist/client/index.html for Firebase Hosting.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
