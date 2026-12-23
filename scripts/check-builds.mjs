// Fails if any installed dependency wants to run a lifecycle script that has
// not been reviewed (listed in pnpm-workspace.yaml ignoredBuiltDependencies).
// pnpm blocks these scripts either way; this makes a new one visible in CI.
import { readFileSync } from "node:fs";

const modules = readFileSync("node_modules/.modules.yaml", "utf8");
const workspace = readFileSync("pnpm-workspace.yaml", "utf8");

const pending = JSON.parse(modules).pendingBuilds ?? [];
const reviewed = [
  ...(workspace.match(/ignoredBuiltDependencies:\n((?:\s+- .+\n?)+)/)?.[1] ?? "")
    .matchAll(/- (\S+)/g),
].map((m) => m[1]);

const nameOf = (id) => id.slice(0, id.lastIndexOf("@"));
const unreviewed = pending.filter((id) => !reviewed.includes(nameOf(id)));

if (unreviewed.length) {
  console.error("Unreviewed dependency build scripts:\n  " + unreviewed.join("\n  "));
  console.error("Review them, then add to ignoredBuiltDependencies or onlyBuiltDependencies.");
  process.exit(1);
}
console.log(`OK: ${pending.length} blocked build script(s), all reviewed.`);
