import { fetchTypicode } from "@/lib/typicode/fetch";

export type User = {
  id: number;
  name: string;
  email: string;
};

export async function getUsers(limit: number = 10, ids: number[] = []): Promise<User[]> {

  const params = new URLSearchParams();
  
  params.append("_limit", limit.toString());

  ids?.forEach((id) => {
    params.append("id", id.toString());
  });

  return fetchTypicode<User[]>(`/users?${params.toString()}`);
}

export async function getUser(id: number): Promise<User> {
  return fetchTypicode<User>(`/users/${id}`);
}
