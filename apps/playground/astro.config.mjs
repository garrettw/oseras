// @ts-check
import { defineConfig } from "astro/config";

// Static output only: the playground must build to plain files that can be
// hosted on any static host without a server or backend.
export default defineConfig({
  output: "static",
  compressHTML: true,
  devToolbar: { enabled: false },
});
