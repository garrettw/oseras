// @ts-check
import { defineConfig } from "astro/config";

// Static output only: the playground must build to plain files that can be
// hosted on any static host without a server or backend.

/** Normalize a base path to Astro's "/" or "/segment/" form. */
function normalizeBase(value) {
  const trimmed = value.trim();
  if (trimmed === "" || trimmed === "/") return "/";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}/`;
}

// Base path resolution:
// 1. BASE_PATH always wins when explicitly set (use "/" for a custom domain
//    or a root build, or e.g. "/oseras" to preview a subpath build locally).
// 2. Otherwise, GitHub Actions project Pages sites default to "/<repo>/" so
//    the site works without any workflow-provided environment variable.
// 3. User/organization sites ("<owner>.github.io") and local builds use "/".
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isGitHubProjectSite =
  process.env.GITHUB_ACTIONS === "true" &&
  repositoryName !== "" &&
  !repositoryName.endsWith(".github.io");
const rawBase = process.env.BASE_PATH ?? (isGitHubProjectSite ? `/${repositoryName}` : "");
const base = normalizeBase(rawBase);

export default defineConfig({
  output: "static",
  compressHTML: true,
  base,
  devToolbar: { enabled: false },
});
