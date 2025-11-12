import mdx from "@mdx-js/rollup";
import { defineConfig } from "vite";

const mdxPlugin = mdx();

export default defineConfig({
  plugins: [
    {
      ...mdxPlugin,
      transform(code, id) {
        // Skip MDX processing for files with ?raw query parameter
        if (id.includes("?raw")) {
          return null; // Let Vite's raw loader handle it
        }
        // Call the original MDX transform function
        return mdxPlugin.transform(code, id);
      },
    },
  ],
});
