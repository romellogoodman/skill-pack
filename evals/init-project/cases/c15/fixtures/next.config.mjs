/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    additionalData: `@use "styles/breakpoints" as bp;`,
    includePaths: ["."],
  },
};

export default nextConfig;
