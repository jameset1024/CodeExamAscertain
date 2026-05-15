import { useNavigate, useSearchParams } from "react-router";
import type { Route } from "./+types/patients";
import { PatientsList } from "~/patients";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Healthcare Dashboard Patients" },
    { name: "description", content: "View all patients" },
  ];
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const url = new URL(request.url)
  const page = url.searchParams.get("page") ?? "1"
  const limit = url.searchParams.get("limit") ?? "25"
  const res = await fetch(`${import.meta.env.VITE_API_URL}/patients?page=${page}&limit=${limit}`)
  return await res.json()
}

export default function Patients({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const page = Number(searchParams.get("page") ?? 1)
  const limit = Number(searchParams.get("limit") ?? 25)

  const setPage = (newPage: number) => {
    const next = new URLSearchParams(searchParams)
    next.set("page", String(newPage))
    navigate(`?${next.toString()}`)
  }

  const setLimit = (newLimit: number) => {
    const next = new URLSearchParams(searchParams)
    next.set("limit", String(newLimit))
    next.set("page", "1")
    navigate(`?${next.toString()}`)
  }

  return <PatientsList data={loaderData} setPage={setPage} setLimit={setLimit} />;
}
