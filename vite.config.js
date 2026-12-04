import { defineConfig } from "vite";
import { cpSync } from "node:fs";
import { resolve, basename } from "node:path";

export default defineConfig({
  root: "index/Main",
  base: "/join/",

  build: {
    outDir: "dist",
    emptyOutDir: true,
  },

  plugins: [
    {
      name: "copy-static-files",

      closeBundle() {
        const source = resolve("index/Main");
        const target = resolve("index/Main/dist");

        const folders = ["js", "IMG", "data", ".htaccess"];

        folders.forEach((folder) => {
          cpSync(resolve(source, folder), resolve(target, folder), {
            recursive: true,
            filter: (path) => basename(path) !== "firebase.js",
          });
        });
      },
    },
  ],
});
