import { APP_NAME } from "@/config/app";

export default function Logo() {
  return (
    <figure className="inline-block">
      <span className="inline-block text-3xl leading-0 transform translate-y-0.5">
        ⚔︎
      </span>
      <span className="inline-block leading-0 font-bold tracking-tight">
        {APP_NAME}
      </span>
    </figure>
  );
}
