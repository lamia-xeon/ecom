// Next.js static export writes prefetch segments as nested folders
// (e.g. about/__next.about/__PAGE__.txt) while the client requests flat names
// (about/__next.about.__PAGE__.txt). Static hosts like GitHub Pages can't rewrite,
// so write a flat copy of each segment file next to its folder.
import { readdirSync, statSync, copyFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.argv[2] ?? "out";
let count = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(dir, full);
    else if (name !== "_next") walk(full);
  }
}

function flatten(parent, segDir) {
  const stack = [segDir];
  while (stack.length) {
    const d = stack.pop();
    for (const name of readdirSync(d)) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) stack.push(full);
      else if (name.endsWith(".txt")) {
        const flat = relative(parent, full).split(sep).join(".");
        copyFileSync(full, join(parent, flat));
        count++;
      }
    }
  }
}

walk(root);
console.log(`flatten-segments: wrote ${count} prefetch files`);
