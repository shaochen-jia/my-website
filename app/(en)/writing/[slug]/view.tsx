"use client";

import { Article, Title } from "../../../_design/article";
import { Blocks } from "../../../_design/render";
import type { Post } from "../../../../content/schema";

export default function PostView({ post }: { post: Post }) {
  return (
    <Article>
      <Title dek={post.dek} date={post.date} read={post.read}>
        {post.title}
      </Title>
      <Blocks blocks={post.body} />
    </Article>
  );
}
