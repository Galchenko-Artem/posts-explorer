import Layout from "@/components/Layout";
import PostListItem from "@/components/PostListItem";
import { api } from "@/lib/axios";
import { queryKeys } from "@/lib/queryClient";
import { Post } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";

async function fetchPosts(): Promise<Post[]> {
  const { data } = await api.get<Post[]>("/posts");
  return data;
}

export default function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: queryKeys.posts,
    queryFn: fetchPosts,
  });
  if (isLoading) return <Layout><p>Loading…</p></Layout>;
  if (isError)   return <Layout><p>Failed to load posts</p></Layout>;
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">All posts</h1>
      <div className="grid gap-3">
        {data!.map((p) => <PostListItem key={p.id} post={p} />)}
      </div>
    </Layout>
  );
}
