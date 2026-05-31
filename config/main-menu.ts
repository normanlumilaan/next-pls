export type MainMenuItem = {
  id: string;
  label: string;
  href: string;
};

export const mainMenu: MainMenuItem[] = [
  {
    id: "index",
    label: "Index",
    href: "/",
  },
  {
    id: "articles",
    label: "Articles",
    href: "/articles",
  },
  {
    id: "authors",
    label: "Authors",
    href: "/authors",
  },
];
