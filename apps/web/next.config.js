/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/course-materials/further-reading/:file.pdf",
        headers: [
          { key: "Content-Disposition", value: "attachment" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
      {
        source: "/learn-runtime/runner.js",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'none'; script-src 'unsafe-eval' https://cdn.jsdelivr.net https://webr.r-wasm.org; connect-src https://cdn.jsdelivr.net https://webr.r-wasm.org; worker-src blob:;",
          },
        ],
      },
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },
};

export default nextConfig;
