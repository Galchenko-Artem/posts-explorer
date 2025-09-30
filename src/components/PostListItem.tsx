import Link from "next/link";
import { Post } from "@/lib/types";
import { truncate } from "@/lib/utils";

export default function PostListItem({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.id}`} className="block rounded-2xl border bg-white p-4 hover:shadow transition">
      <h3 className="font-semibold mb-1">{post.title}</h3>
      <p className="text-sm text-gray-600">{truncate(post.body, 100)}</p>
    </Link>
  );
}
