// Checks manifests, skills, relative links and accidental personal data. No dependencies.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = join(root, "plugins", "ideaworks");
const errors = [];
const fail = (file, message) => errors.push(`${relative(root, file).split(sep).join("/")}: ${message}`);

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if ([".git", "node_modules"].includes(entry.name)) return [];
    // A contributor's own backlog in the repository root is ignored by Git.
    if (dir === root && entry.name.toLowerCase() === ".backlog") return [];
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const files = walk(root);
const json = {};
for (const file of files.filter((f) => f.endsWith(".json"))) {
  try {
    json[relative(root, file).split(sep).join("/")] = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    fail(file, `invalid JSON: ${error.message}`);
  }
}

// Both manifests must describe the same release.
const claude = json["plugins/ideaworks/.claude-plugin/plugin.json"] ?? {};
const codex = json["plugins/ideaworks/.codex-plugin/plugin.json"] ?? {};
for (const key of ["name", "version", "description", "repository", "license"]) {
  if (!claude[key] || claude[key] !== codex[key]) fail(plugin, `manifests differ or lack "${key}"`);
}
if (!readFileSync(join(root, "CHANGELOG.md"), "utf8").includes(`## ${claude.version}`)) {
  fail(join(root, "CHANGELOG.md"), `no entry for ${claude.version}`);
}

// Skill name = folder name; Codex and Claude need a short description.
for (const entry of readdirSync(join(plugin, "skills"))) {
  const file = join(plugin, "skills", entry, "SKILL.md");
  if (!existsSync(file)) { fail(file, "missing"); continue; }
  const front = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
  if (front.match(/^name: (.+)$/m)?.[1].trim() !== entry) fail(file, "name must match the folder");
  const description = front.match(/^description: "(.+)"$/m)?.[1] ?? "";
  if (!description || description.length > 1024) fail(file, "description missing or over 1024 characters");
}

const patterns = [
  ["Windows path", /\b[A-Z]:\\{1,2}[\w-]/],
  ["home folder", /\/(?:Users|home)\/[a-z]/],
  ["e-mail address", /[\w.+-]+@[\w-]+\.[a-z]{2,}/i],
];
const terms = (process.env.IDEAWORKS_PRIVATE_TERMS ?? "").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);

for (const file of files.filter((f) => /\.(md|json|ya?ml|mjs)$/.test(f))) {
  const text = readFileSync(file, "utf8");
  if (text.includes("\uFFFD")) fail(file, "broken encoding");
  for (const [label, pattern] of patterns) {
    const hit = text.match(pattern);
    if (hit && !file.endsWith("validate.mjs")) fail(file, `${label}: ${hit[0]}`);
  }
  for (const term of terms) if (text.toLowerCase().includes(term)) fail(file, `private term: ${term}`);
  if (!file.endsWith(".md")) continue;
  const links = [...text.matchAll(/\]\((?!https?:|#)([^)\s#]+)/g), ...text.matchAll(/`((?:\.\.\/)+[\w./-]+)`/g)];
  for (const [, link] of links) {
    if (!existsSync(resolve(dirname(file), link))) fail(file, `missing target: ${link}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${files.length} files checked, version ${claude.version}`);
