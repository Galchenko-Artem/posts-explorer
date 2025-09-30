import Layout from "@/components/Layout";
import PostListItem from "@/components/PostListItem";
import { api } from "@/lib/axios";
import { queryKeys } from "@/lib/queryClient";
import { Post } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";

async function fetchPosts(): Promise<Post[]> {
  const { data } = await api.get<Post[]>("/posts");
  return data;
}

export default function SearchPage() {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: queryKeys.posts,
    queryFn: fetchPosts,
  });
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return data;
    return data.filter(p => p.title.toLowerCase().includes(s));
  }, [q, data]);
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Search</h1>
      <form
        className="mb-4 flex gap-2"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by title…"
          className="w-full rounded-lg border px-3 py-2"
        />
        <button className="rounded-lg border px-4">Search</button>
      </form>
      {isLoading && <p>Loading…</p>}
      {isError && <p>Failed to load</p>}
      <div className="grid gap-3">
        {results.map((p) => <PostListItem key={p.id} post={p} />)}
        {!isLoading && results.length === 0 && <p>No results</p>}
      </div>
    </Layout>
  );
}
