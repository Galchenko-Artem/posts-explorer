import Layout from "@/components/Layout";
import { api } from "@/lib/axios";
import { createQueryClient, queryKeys } from "@/lib/queryClient";
import type { Post } from "@/lib/types";
import { useQuery, dehydrate } from "@tanstack/react-query";
import type { GetServerSideProps } from "next";

async function fetchPost(id: number): Promise<Post> {
  const { data } = await api.get<Post>(`/posts/${id}`);
  return data;
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const id = Number(ctx.params?.id);
  if (Number.isNaN(id)) return { notFound: true };
  const qc = createQueryClient();
  await qc.prefetchQuery({ queryKey: queryKeys.post(id), queryFn: () => fetchPost(id) });
  return { props: { dehydratedState: dehydrate(qc), id } };
};

export default function PostPage({ id }: { id: number }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: queryKeys.post(id),
    queryFn: () => fetchPost(id),
  });
  return (
    <Layout>
      <button onClick={() => history.back()} className="mb-4 rounded-lg border px-3 py-1 hover:bg-gray-50">← Back</button>
      {isLoading && <p>Loading…</p>}
      {isError && <p>Failed to load post</p>}
      {data && (
        <>
          <h1 className="text-2xl font-bold mb-2">{data.title}</h1>
          <p className="leading-7">{data.body}</p>
        </>
      )}
    </Layout>
  );
}
