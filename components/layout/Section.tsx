function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold">
      {children}
    </h2>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return (
    <section className="pt-6 pb-6 [&:first-child]:pt-12 [&:last-child]:pb-12">
      {children}
    </section>
  );
}

Section.Title = SectionTitle;

export default Section;
