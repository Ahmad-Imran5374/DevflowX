import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 95],
  },
  async redirects() {
    const moved: Record<string, string> = {
      "saas-development": "custom-software-development",
      "backend-api-development": "custom-software-development",
      "web-application-development": "website-design-development",
      "ai-integration-llm-development": "ai-business-automation",
      "business-process-automation": "ai-business-automation",
    };
    return Object.entries(moved).map(([from, to]) => ({
      source: `/services/${from}`,
      destination: `/services/${to}`,
      permanent: true,
    }));
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
