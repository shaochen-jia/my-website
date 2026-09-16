import { getPublishedPosts } from "../../../lib/content";
import WritingIndex from "./index-view";

export const metadata = {
  title: "Writing — Shaochen Jia",
  description:
    "Notes on autonomous systems, the economics of building with language models, and failure modes that only show up after something has run unattended.",
};

export default function Page() {
  return <WritingIndex posts={getPublishedPosts()} />;
}
