import { spawn } from "node:child_process";

const port = process.env.PORT ?? "3000";
const child = spawn("vercel", ["dev", "-L", "--listen", port], {
  stdio: "inherit",
  env: process.env,
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
