import { readFileSync } from "node:fs";
const file = new URL("../data/content-library.json", import.meta.url);
const db = JSON.parse(readFileSync(file, "utf8"));
if (db.schemaVersion !== 1) throw new Error("Unsupported content database schemaVersion");
if (!Array.isArray(db.categories) || !Array.isArray(db.trendIdeas)) throw new Error("Missing categories or trendIdeas arrays");
for (const category of db.categories) {
  if (!category.id || !category.name || !Array.isArray(category.templates) || !Array.isArray(category.hashtags)) throw new Error("Invalid category: " + (category.id || "unknown"));
  for (const item of category.templates) if (!item.title || !item.body) throw new Error("Invalid template in " + category.id);
}
console.log(`Content DB OK: ${db.categories.length} categories, ${db.categories.reduce((n,c)=>n+c.templates.length,0)} templates, ${db.trendIdeas.length} trend ideas.`);
