import type { NextConfig } from "next";
const config: NextConfig = { images: { remotePatterns: [{ protocol: "https", hostname: "www.kadipiatas.desa.id", pathname: "/desa/**" }] } };
export default config;
