const migrate = Bun.spawnSync(["bun", "node_modules/prisma/build/index.js", "migrate", "deploy"], {
  stdio: ["inherit", "inherit", "inherit"],
});
if (migrate.exitCode !== 0) process.exit(migrate.exitCode ?? 1);

import("./dist/server/entry.mjs");
