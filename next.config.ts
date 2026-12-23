import type { NextConfig } from "next";

// ── External origins this site actually loads from ───────────────────────────
// Update this list if you add new third-party services.
const GOOGLE_FONTS_CSS  = "https://fonts.googleapis.com";
const GOOGLE_FONTS_WOFF = "https://fonts.gstatic.com";

const ContentSecurityPolicy = `
  default-src   'self';

  script-src    'self' 'unsafe-inline' 'unsafe-eval';

  style-src     'self' 'unsafe-inline' ${GOOGLE_FONTS_CSS};

  font-src      'self' ${GOOGLE_FONTS_WOFF};

  img-src       'self' data: blob:;

  connect-src   'self';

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

// Addresses from the previous site, which are on résumés and in search results.
const moved: [string, string][] = [
  ["/work/order-reporting", "order"],
  ["/work/moodle-downloader", "moodle"],
  ["/writing", "writing"],
  ["/writing/your-agent-probably-isnt-an-agent", "agent-or-not"],
  ["/writing/what-one-lecture-recording-costs", "lecture-cost"],
  ["/writing/a-failure-state-nobody-could-reach", "dead-state"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return moved.flatMap(([source, page]) => [
      { source, destination: `/#${page}`, permanent: false },
      { source: `/zh${source}`, destination: `/zh#${page}`, permanent: false },
    ]);
  },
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
