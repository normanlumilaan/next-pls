import { ErrorPublicAPI } from "@/lib/error/ErrorPublicAPI";

const BASE_URL = "https://motivational-spark-api.vercel.app";

export type Quote = {
  quote: string;
  author: string;
};

export async function fetchQuotesAPI<T>(
  path: string,
): Promise<T> {
  const url = new URL(path, BASE_URL);

  let response: Response;
  try {
    response = await fetch(url.toString());
  } catch (error) {
    throw new ErrorPublicAPI("QuotesAPIError", `Network request failed for ${path}`, {
      path,
      url: url.toString(),
      cause: error,
    });
  }

  if (!response.ok) {
    throw new ErrorPublicAPI(
      "QuotesAPIError",
      `Quotes API request failed with ${response.status} ${response.statusText}`,
      {
        path,
        url: url.toString(),
        status: response.status,
      },
    );
  }

  try {
    return (await response.json()) as T;
  } catch (error) {
    throw new ErrorPublicAPI("QuotesAPIError", `Failed to parse JSON response for ${path}`, {
      path,
      url: url.toString(),
      status: response.status,
      cause: error,
    });
  }
}
