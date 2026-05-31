import { fetchTypicode } from "@/lib/typicode/fetch";

export type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

export async function getPosts(limit: number = 10, userIds: number[] = []): Promise<Post[]> {
  const params = new URLSearchParams();
  
  params.append("_limit", limit.toString());

  userIds.forEach((userId) => {
    params.append("userId", userId.toString());
  });

  return fetchTypicode<Post[]>(`/posts?${params.toString()}`);
}

export async function getPost(id: number): Promise<Post | null> {
  const post = await fetchTypicode<Post | Record<string, never>>(`/posts/${id}`);
  // jsonplaceholder returns `{}` for missing ids
  if (!post || typeof post !== "object" || !("id" in post)) return null;
  return post as Post;
}

