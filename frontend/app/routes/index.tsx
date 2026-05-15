import type { Route } from "./+types/index";
import { Dashboard } from "~/dashboard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Healthcare Dashboard App" },
    { name: "description", content: "Healthcare patient management app" },
  ];
}

export async function clientLoader() {
  const res = await fetch(import.meta.env.VITE_API_URL + '/patients?order_by=created_at&order_type=desc&limit=10')
  return await res.json()
}

export default function Index({ loaderData }: Route.ComponentProps) {
  return <Dashboard data={loaderData}/>;
}
