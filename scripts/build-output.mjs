import { existsSync } from "node:fs";
import { resolve } from "node:path";

/** The Nitro output is authoritative whenever it exists; never mask a partial
 * Nitro build with stale dist files. The old TanStack layout stays supported. */
export function buildOutput(cwd = process.cwd(), requested) {
  const outputPath = requested ?? (existsSync(resolve(cwd, ".output")) ? ".output" : "dist");
  if (outputPath !== ".output" && outputPath !== "dist") {
    throw new Error(`Layout de build inválido: ${outputPath}`);
  }
  const root = resolve(cwd, outputPath);
  return {
    outputPath,
    root,
    client: resolve(root, outputPath === ".output" ? "public" : "client"),
    server: resolve(root, "server"),
  };
}
