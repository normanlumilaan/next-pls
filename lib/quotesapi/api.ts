import { fetchQuotesAPI, type Quote } from "@/lib/quotesapi/fetch";

export async function getQuoteRandom() {
  return fetchQuotesAPI<Quote>("/api/quotes/random");
}
