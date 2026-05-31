import Container from "@/components/layout/Container";
import Logo from "@/components/ui/Logo";
import MainMenu from "@/components/header/MainMenu";
import { mainMenu } from "@/config/main-menu";

export default function Header({ route }: { route: string }) {
  return (
    <header className="py-4 border-b border-gray-200">
      <Container>
          <div className="flex items-center justify-between">
            <Logo />
            <MainMenu items={mainMenu} active={route} />
          </div>
      </Container>
    </header>
  );
}
