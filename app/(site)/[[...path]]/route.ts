import { sitePage, sitePaths } from "../../../lib/site";

// Every page is built once and served as a static file. Anything else is a 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => sitePaths().map((path) => ({ path }));

export async function GET(_: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  return sitePage((await params).path ?? []);
}
