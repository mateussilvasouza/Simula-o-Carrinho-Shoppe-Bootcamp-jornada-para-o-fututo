import * as esbuild from "esbuild";

await esbuild.build({
  entryPoints: ["src/index.ts"],
  tsconfig: "tsconfig.json",
  bundle: true,
  sourcemap: true,
  minify: true,
  format: "esm",
  loader: { ".json": "json" },
  platform: "node",
  outfile: "dist/index.js",
});
