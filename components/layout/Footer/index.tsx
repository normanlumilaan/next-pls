import Container from "@/components/layout/Container";
import Logo from "@/components/ui/Logo"
import Weather from "@/widgets/Weather";

export default function Footer() {
  return (
    <footer className="py-4 border-t border-gray-200 bg-black text-white">
      <Container>
        <div className="flex items-center justify-center text-gray-300 text-sm">
          <span>&copy; {new Date().getFullYear()}</span>&nbsp;<Logo />
        </div>
        <Weather />
      </Container>
    </footer>
  );
}
