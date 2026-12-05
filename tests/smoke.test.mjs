import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const rootDir = path.resolve(import.meta.dirname, "..");

test("package bin entry builds into executable ESM CLI bundle", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  assert.equal(pkg.name, "fangge");
  assert.equal(typeof pkg.bin?.fangge, "string");

  const cliEntry = path.join(rootDir, pkg.bin.fangge);
  assert.ok(fs.existsSync(cliEntry), `${pkg.bin.fangge} missing — run pnpm build first`);

  const bundle = fs.readFileSync(cliEntry, "utf8");
  assert.ok(bundle.startsWith("#!/usr/bin/env node"), "CLI bundle must start with node shebang");
  assert.match(bundle, /Fango/);
  assert.match(bundle, /ListenHub/);
});
