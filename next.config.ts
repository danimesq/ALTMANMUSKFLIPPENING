import type { NextConfig } from "next";

const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  // GitHub Pages serves this project from /<repository-name>, not the domain root.
  basePath: isGitHubPagesBuild ? "/ALTMANMUSKFLIPPENING" : "",
  // Export plain HTML, CSS, and JS because GitHub Pages has no Next.js server.
  output: "export",
  // Emit /route/index.html so static hosting can resolve routes without rewrites.
  trailingSlash: true,
  // The built-in image optimizer requires a server, which GitHub Pages does not provide.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
