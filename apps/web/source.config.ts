import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import { codeThemes } from "./lib/code-theme";

export const docs = defineDocs({
  dir: "content/docs",
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: codeThemes,
      // No limit: at Shiki's 500 ms a line, a build on a busy machine gave the
      // rest of a line one color.
      tokenizeTimeLimit: 0,
    },
  },
});
