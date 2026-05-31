import Container from "@/components/layout/Container";

export default function Hero({ children }: { children: React.ReactNode }) {
  return (
    <Container>
      <div className="flex flex-col items-center justify-center relative rounded-lg overflow-hidden min-h-[40dvh] py-12 px-4 bg-gray-100">
        {children}
      </div>
    </Container>
  );
}
