/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the quiz URLs exactly like the original: "/" and "/start/?step=..."
  trailingSlash: true,

  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/quiz/index.html" },
        { source: "/start/", destination: "/quiz/start/index.html" },
        { source: "/ng/", destination: "/ng/index.html" },
        { source: "/ng/start/", destination: "/ng/start/index.html" },
        { source: "/pk/", destination: "/pk/index.html" },
        { source: "/pk/start/", destination: "/pk/start/index.html" },
      ],
    };
  },

  async headers() {
    return [
      {
        // Quiz scripts, styles, fonts and images (file names are hashed, safe to cache)
        source: "/_quiz/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
