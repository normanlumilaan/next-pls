export default function Blockquote({ quote, author }: { quote: string, author?: string }) {
  return (
    <figure className="border-l-4 border-gray-400 pl-4 py-2">
      <div className="flex flex-col gap-2 max-w-2xl">
        <blockquote className="text-2xl font-medium [&:before]:content-['“'] [&:after]:content-['”']">
          {quote}
        </blockquote>
        {author && (
          <figcaption>
            <cite className="text font-medium italic text-gray-400">{author}</cite>
          </figcaption>
        )}
      </div>
    </figure>
  );
}
