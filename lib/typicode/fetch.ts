import { ErrorPublicAPI } from "@/lib/error/ErrorPublicAPI";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchTypicode<T>(
  path: string,
  method: "GET" | "POST" = "GET",
): Promise<T> {
  const url = new URL(path, BASE_URL);

  let response: Response;
  try {
    response = await fetch(url.toString(), { method });
  } catch (error) {
    throw new ErrorPublicAPI("TypicodeApiError", `Network request failed for ${path}`, {
      path,
      url: url.toString(),
      cause: error,
    });
  }

  if (!response.ok) {
    throw new ErrorPublicAPI("TypicodeApiError", `Typicode request failed with ${response.status} ${response.statusText}`, {
      path,
      url: url.toString(),
      status: response.status,
    });
  }

  try {
    return (await response.json()) as T;
  } catch (error) {
    throw new ErrorPublicAPI("TypicodeApiError", `Failed to parse JSON response for ${path}`, {
      path,
      url: url.toString(),
      status: response.status,
      cause: error,
    });
  }
}
