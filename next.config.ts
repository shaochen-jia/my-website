import type { NextConfig } from "next";

// ── External origins this site actually loads from ───────────────────────────
// Update this list if you add new third-party services.
const CARTO_TILES  = "https://*.basemaps.cartocdn.com";
const UNPKG        = "https://unpkg.com";
const GOOGLE_FONTS_CSS  = "https://fonts.googleapis.com";
const GOOGLE_FONTS_WOFF = "https://fonts.gstatic.com";

const ContentSecurityPolicy = `
  default-src   'self';

  script-src    'self' 'unsafe-inline' 'unsafe-eval' ${UNPKG};

  style-src     'self' 'unsafe-inline' ${UNPKG} ${GOOGLE_FONTS_CSS};

  font-src      'self' ${GOOGLE_FONTS_WOFF};

  img-src       'self' data: blob: ${CARTO_TILES};

  connect-src   'self' ${CARTO_TILES};

  frame-src     'none';

  object-src    'none';

  base-uri      'self';

  form-action   'self';

  upgrade-insecure-requests;
`
  .replace(/\n/g, " ")
  .replace(/\s{2,}/g, " ")
  .trim();

const securityHeaders = [
  // ── Prevents browsers from MIME-sniffing the content-type
  { key: "X-Content-Type-Options",    value: "nosniff" },

  // ── Blocks this page from being embedded in iframes (clickjacking defence)
  { key: "X-Frame-Options",           value: "DENY" },

  // ── Only send the origin (not the full URL) as the Referer header
  { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },

  // ── Disable browser features this site doesn't need
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },

  // ── Force HTTPS for 2 years; include subdomains
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },

  // ── Content Security Policy (XSS / injection defence)
  { key: "Content-Security-Policy",   value: ContentSecurityPolicy },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Apply to every route
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
