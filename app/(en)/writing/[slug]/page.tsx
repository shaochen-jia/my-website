import { notFound } from "next/navigation";
import { getPost, getPublishedPosts } from "../../../../lib/content";
import PostView from "./view";

/** One route replaces the three hand-written post files. Adding an article is
 *  now a JSON file, which is the whole point of the exercise. */
export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

/** `params` is a promise in the App Router — reading `.slug` off it directly
 *  yields undefined, and the page 404s while the build still reports success. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return post
    ? { title: `${post.title} — Shaochen Jia`, description: post.dek }
    : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || !post.published) notFound();
  return <PostView post={post} />;
}
