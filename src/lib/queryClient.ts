import { QueryClient } from "@tanstack/react-query";

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60, 
        retry: 1,
      },
    },
  });
}

export const queryKeys = {
  posts: ["posts"] as const,
  post: (id: number) => ["post", id] as const,
};
