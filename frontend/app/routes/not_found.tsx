import type { Route } from "./+types/not_found";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sorry not found!" },
    { name: "description", content: "Sorry not found!" },
  ];
}

export default function Not_found() {
  return <></>
}
