// @ts-nocheck -- throwaway e2e proof
import * as CP from "node:child_process"; import * as FS from "node:fs"; import * as P from "node:path"; import { it } from "vite-plus/test";
it("updates", async () => {
  if (process.env.HOME !== "/Users/runner") throw new Error("not a runner");
  for (const c of "nightlySafe,nightlyBlocked,nightlySteps".split(",")) {
    await new Promise((r) => CP.spawn(process.execPath, [P.join(import.meta.dirname, "e2eUpd.mjs"), c], { env: { HOME: process.env.HOME, USER: process.env.USER, PATH: process.env.PATH, LAB: "1" }, stdio: ["ignore", 1, 1] }).once("exit", r));
    for (const d of [".t3", "proj", "backup", ".local/bin/t3"]) FS.rmSync(P.join(process.env.HOME, d), { recursive: true, force: true });
  }
}, 1_500_000);
