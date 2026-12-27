import { mkdirSync, writeFileSync } from "node:fs";

const line = "At 99%, your download started feeling like commitment — I'm a router; I connect with everyone and finish with no one.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line, "utf8");
