import { existsSync, readFileSync } from "node:fs";

const required = [
  "package.json",
  "cordis.patch.yml",
  "lib/index.mjs",
  "lib/core.mjs",
  "README.md",
  "README.en.md",
  "LICENSE",
  "CHANGELOG.md",
];

let failures = 0;
function check(name, cond) {
  if (cond) console.log(`ok   ${name}`);
  else {
    failures += 1;
    console.error(`FAIL ${name}`);
  }
}

for (const f of required) check(`file ${f}`, existsSync(f));

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
check("name is dsh-file-search", pkg.name === "dsh-file-search");
check("version semver", /^\d+\.\d+\.\d+/.test(pkg.version));
check("license MIT", pkg.license === "MIT");
check("type module", pkg.type === "module");
check("main file exists", existsSync(pkg.main.replace(/^\.\//, "")));
check("files includes lib", Array.isArray(pkg.files) && pkg.files.includes("lib"));
check("files includes cordis.patch.yml", pkg.files.includes("cordis.patch.yml"));
check("dsh.bundle.patch", pkg.dsh?.bundle?.patch === "./cordis.patch.yml");
check("keywords >= 3", Array.isArray(pkg.keywords) && pkg.keywords.length >= 3);
check("engines.dsh declared", typeof pkg.engines?.dsh === "string" && pkg.engines.dsh.length > 0);
check("peer dsh-tools declared", typeof pkg.peerDependencies?.["@deepseek-ai/dsh-tools"] === "string");
check("homepage set", typeof pkg.homepage === "string" && pkg.homepage.includes("github.com"));
check("repository set", typeof pkg.repository?.url === "string");

const index = readFileSync("lib/index.mjs", "utf8");
check("apply exported", /export function apply\(ctx\)/.test(index));
check("defineTool used", /defineTool/.test(index));
check("file_search registered", index.includes('"file_search"') || index.includes("'file_search'"));

const readme = readFileSync("README.md", "utf8");
check("README has 安装", readme.includes("## 安装"));
check("README has 功能", readme.includes("## 功能"));
check("README has 示例", readme.includes("## 示例"));
check("README has AI 声明", readme.includes("AI 生成声明"));
check("README length > 2000", readme.length > 2000);

console.log(failures === 0 ? "\nSELFCHECK PASS" : `\n${failures} FAILED`);
process.exitCode = failures === 0 ? 0 : 1;
