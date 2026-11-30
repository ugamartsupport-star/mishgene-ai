import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const jsFiles = [join(root, "src/index.js")];
for (const file of readdirSync(join(root, "public"))) {
  if (file.endsWith(".js")) jsFiles.push(join(root, "public", file));
}

let failed = false;
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    failed = true;
    process.stderr.write("JavaScript syntax check failed: " + file + "\n");
    process.stderr.write(result.stderr || result.stdout || "Unknown syntax error\n");
  } else {
    process.stdout.write("PASS JavaScript syntax: " + file.replace(root + "/", "") + "\n");
  }
}

const htmlPath = join(root, "public/index.html");
const html = readFileSync(htmlPath, "utf8");
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
const idSet = new Set(ids);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicateIds.length) {
  failed = true;
  process.stderr.write("Duplicate HTML IDs: " + [...new Set(duplicateIds)].join(", ") + "\n");
} else {
  process.stdout.write("PASS HTML IDs are unique (" + ids.length + " IDs)\n");
}

const missingTargets = [...new Set([...html.matchAll(/href=["']#([^"']+)["']/g)].map(match => match[1]))]
  .filter(target => target && !idSet.has(target));
if (missingTargets.length) {
  failed = true;
  process.stderr.write("Missing in-page navigation targets: " + missingTargets.join(", ") + "\n");
} else {
  process.stdout.write("PASS In-page navigation targets resolve\n");
}

const localScripts = [...html.matchAll(/<script\b[^>]*\bsrc=["'](\/[^"']+\.js)["']/g)].map(match => match[1]);
const missingScripts = localScripts.filter(src => !existsSync(join(root, "public", src.slice(1))));
if (missingScripts.length) {
  failed = true;
  process.stderr.write("Missing local JavaScript assets: " + missingScripts.join(", ") + "\n");
} else {
  process.stdout.write("PASS Local JavaScript assets resolve (" + localScripts.length + " scripts)\n");
}

if (failed) process.exit(1);
process.stdout.write("MishGene validation completed successfully.\n");
