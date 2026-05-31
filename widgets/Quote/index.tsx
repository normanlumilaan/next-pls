import Blockquote from "@/components/ui/Blockquote";
import type { Quote } from "@/lib/quotesapi/fetch";
import { getQuoteRandom } from "@/lib/quotesapi/api";

export default async function Quote() {

  const quote = await getQuoteRandom();
  
  return (
    <Blockquote
      quote={quote?.quote}
      author={quote?.author} 
    />
  );

}