// Ensures lightningcss native binaries are available for both Windows and Linux (WSL).
// This is needed because the project may be run from either environment.
const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");
const root = path.join(__dirname, "..");
const nodeModules = path.join(root, "node_modules");

// Find the installed lightningcss version
let version;
try {
  const pkg = require(path.join(nodeModules, "lightningcss", "package.json"));
  version = pkg.version;
} catch {
  process.exit(0);
}

const binaries = [
  "lightningcss-win32-x64-msvc",
  "lightningcss-linux-x64-gnu",
  "lightningcss-linux-x64-musl",
];

for (const bin of binaries) {
  const binDir = path.join(nodeModules, bin);
  const platformId = bin.replace("lightningcss-", "");
  const nodeFile = path.join(binDir, `lightningcss.${platformId}.node`);
  if (fs.existsSync(nodeFile)) continue;

  console.log(`Installing ${bin}@${version}...`);
  try {
    // Download the tarball using npm pack
    const tarball = execSync(`npm pack ${bin}@${version} --pack-destination .`, {
      cwd: root,
      encoding: "utf-8",
    }).trim();

    const tarballPath = path.join(root, tarball);

    // Use Node.js to extract - convert path to forward slashes for tar
    const targetDir = binDir.replace(/\\/g, "/");
    fs.mkdirSync(binDir, { recursive: true });

    // Use tar with forward-slash path
    execSync(`tar -xzf "${tarball}" --strip-components=1 -C "${targetDir}"`, {
      cwd: root,
    });

    // Clean up tarball
    fs.unlinkSync(tarballPath);
    console.log(`  Installed ${bin} successfully.`);
  } catch (e) {
    // Non-fatal: may not be needed on this platform
    console.log(`  Skipped ${bin}: ${e.message.split("\n")[0]}`);
  }
}
