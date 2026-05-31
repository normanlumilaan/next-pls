import type { MainMenuItem } from "@/config/main-menu";
import clsx from "clsx";
import Link from "next/link";

export type MainMenuProps = {
  items: MainMenuItem[];
  active: MainMenuItem["href"];
}

export default function MainMenu({ items, active = "/" }: MainMenuProps) {
  return (
    <nav id="main-menu" className="flex gap-4">
      <ul className="flex gap-4">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={active === item.href ? "page" : undefined}
              className={clsx("inline-block no-underline [&:hover]:underline", active === item.href && "underline")}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}