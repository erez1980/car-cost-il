export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://erez1980.github.io/car-cost-il/sitemap.xml",
  };
}
