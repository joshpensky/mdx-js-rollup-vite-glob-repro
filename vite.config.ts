import mdx from "@mdx-js/rollup";
import { defineConfig } from "vite";
import type { Plugin } from "vite";

// Wrap MDX plugin to skip files with ?raw query parameter
function mdxSkipRaw(): Plugin {
  const mdxPlugin = mdx();
  const originalLoad = (mdxPlugin as any).load;
  const originalTransform = (mdxPlugin as any).transform;

  return {
    ...mdxPlugin,
    name: "mdx-skip-raw",
    load(id) {
      // Skip MDX processing if the file has ?raw query parameter
      if (id.includes("?raw")) {
        return null; // Let Vite's raw loader handle it
      }
      // Otherwise, use the MDX plugin's load function
      return originalLoad?.call(this, id);
    },
    transform(code, id) {
      // Skip MDX transformation if the file has ?raw query parameter
      if (id.includes("?raw")) {
        return null; // Let Vite's raw loader handle it
      }
      // Otherwise, use the MDX plugin's transform function
      return originalTransform?.call(this, code, id);
    },
  };
}

export default defineConfig({
  plugins: [mdxSkipRaw()],
});
