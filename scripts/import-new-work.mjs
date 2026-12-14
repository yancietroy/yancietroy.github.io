// Converts Troy's exported Figma screens (Allie, Velaro, family hub test) into web-sized WebP files.
// Usage: node scripts/import-new-work.mjs
// Sources: ~/Downloads/Allie, ~/Downloads/Velaro (crops from troy-job-search/dribbble/build_velaro.py),
// ~/Downloads/Trial Stuff.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const dl = path.join(os.homedir(), "Downloads");
const out = path.resolve("public", "work");

// [source, slug, name, optional crop {left, top, width, height} in source pixels]
const jobs = [
  ["Allie/Onboarding - connected.png", "allie", "setup-connected", { left: 200, top: 180, width: 1040, height: 950 }],
  ["Allie/My Team - Dashboard - expanded.png", "allie", "targets-panel"],
  ["Allie/Team Member - My Team.png", "allie", "team-comparison", { left: 0, top: 0, width: 1440, height: 900 }],
  ["Allie/1.2.0 Invite User-1.png", "allie", "invite-role"],
  ["Allie/Permissions default - checked.png", "allie", "permissions", { left: 0, top: 0, width: 1440, height: 1000 }],
  ["Allie/actions tab - show note selected-2.png", "allie", "mentoring-notes"],
  ["Velaro/Reports/text empty state-3.png", "velaro", "ai-faq-review", { left: 615, top: 240, width: 2215, height: 1520 }],
  ["Velaro/Workflow/Workflows/table/logs filled.png", "velaro", "workflow-logs", { left: 504, top: 288, width: 1872, height: 1475 }],
  ["Velaro/Reports/Agent Availability (Manager).png", "velaro", "agent-availability", { left: 634, top: 317, width: 2203, height: 1728 }],
  ["Trial Stuff/Home Screen - Today.png", "family-hub", "wall-today"],
  ["Trial Stuff/Home Screen - Week.png", "family-hub", "wall-week"],
  ["Trial Stuff/Task.png", "family-hub", "wall-chores"],
  ["Trial Stuff/standby night.png", "family-hub", "standby-night"],
  ["Trial Stuff/Home Screen.png", "family-hub", "phone-today"],
  ["Trial Stuff/Tasks.png", "family-hub", "phone-chores"],
];

for (const [src, slug, name, crop] of jobs) {
  const dir = path.join(out, slug);
  fs.mkdirSync(dir, { recursive: true });
  let img = sharp(path.join(dl, src));
  if (crop) img = img.extract(crop);
  const file = path.join(dir, `${name}.webp`);
  await img.resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 86 }).toFile(file);
  console.log("wrote", path.relative(process.cwd(), file));
}
