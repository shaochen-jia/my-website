import { sitePage } from "../../../lib/site";

// Read once at build time and served as a static page.
export const dynamic = "force-static";

export function GET() {
  return sitePage("zh");
}
