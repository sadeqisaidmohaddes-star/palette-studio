/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  output: "export",
  basePath: isGitHubPages ? "/palette-studio" : "",
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
