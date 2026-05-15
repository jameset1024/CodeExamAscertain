import React from "react";
import { Dialog } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "~/components/ui/table";
import {
    Card,
    CardAction,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "~/components/ui/card";
import {capitalize, client_age, client_last_visit} from "~/lib/utils";
import {NavLink, useNavigate} from "react-router";
import {PaginationBlock} from "~/components/pagination";
import {Button} from "~/components/ui/button";

type Patient = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address: string;
    dob: string;
    gender: string;
    status: string;
    role: string;
    last_visit: string;
}
type PatientLoaderData =  {
    total: number,
    limit: number,
    page: number,
    pages: number,
    data: Patient[]
};

type PatientListProps = {
    data: PatientLoaderData,
    setPage: (page: number) => void,
    setLimit: (limit: number) => void,
}

const CreatePatientDialog = () => {
    const [open, setOpen] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)
        const data = Object.fromEntries(new FormData(e.currentTarget))

        const res = await fetch(`${import.meta.env.VITE_API_URL}/patients`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })

        if (res.ok) {
            const patient = await res.json()
            navigate(`/patient/${patient.id}`)
        } else {
            const body = await res.json()
            setError(body.detail ?? 'Failed to create patient.')
        }
    }

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
                <Button>Create Patient</Button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                    <Dialog.Title className="text-lg font-semibold">Create Patient</Dialog.Title>
                    <Dialog.Description className="text-sm text-gray-500 mt-1">
                        Fill in the patient details below.
                    </Dialog.Description>
                    <form onSubmit={handleSubmit}>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="first_name">First Name</label>
                                <input className="border rounded px-3 py-2 text-sm" id="first_name" name="first_name" required />
                            </fieldset>
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="last_name">Last Name</label>
                                <input className="border rounded px-3 py-2 text-sm" id="last_name" name="last_name" required />
                            </fieldset>
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="dob">Date of Birth</label>
                                <input className="border rounded px-3 py-2 text-sm" id="dob" name="dob" type="date" required />
                            </fieldset>
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="email">Email</label>
                                <input className="border rounded px-3 py-2 text-sm" id="email" name="email" type="email" required />
                            </fieldset>
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="phone_type">Phone Type</label>
                                <select className="border rounded px-3 py-2 text-sm" id="phone_type" name="phone_type">
                                    <option value="mobile">Mobile</option>
                                    <option value="home">Home</option>
                                    <option value="work">Work</option>
                                </select>
                            </fieldset>
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="phone_number">Phone Number</label>
                                <input className="border rounded px-3 py-2 text-sm" id="phone_number" name="phone_number" type="tel" required />
                            </fieldset>
                            <fieldset className="col-span-2 flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="street_address">Street Address</label>
                                <input className="border rounded px-3 py-2 text-sm" id="street_address" name="street_address" required />
                            </fieldset>
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="city">City</label>
                                <input className="border rounded px-3 py-2 text-sm" id="city" name="city" required />
                            </fieldset>
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="state">State</label>
                                <input className="border rounded px-3 py-2 text-sm" id="state" name="state" required />
                            </fieldset>
                            <fieldset className="flex flex-col gap-1">
                                <label className="text-sm font-medium" htmlFor="zip_code">Zip Code</label>
                                <input className="border rounded px-3 py-2 text-sm" id="zip_code" name="zip_code" required />
                            </fieldset>
                        </div>
                        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
                        <div className="flex justify-end mt-6">
                            <Button type="submit">Create Patient</Button>
                        </div>
                    </form>
                    <Dialog.Close asChild>
                        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600" aria-label="Close">
                            <Cross2Icon />
                        </button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
export function PatientsList({ data, setPage, setLimit }: PatientListProps) {
    return (
        <div className="flex items-center flex-wrap justify-center pt-16 pb-4">
            <div className={'w-3/4 mx-auto flex justify-end mb-8'}>
                <CreatePatientDialog />
            </div>
            <div className="flex-1 flex flex-col items-center lg:gap-16 min-h-0 max-w-[100vw]">
                <Card size={"default"} className={"mx-auto w-11/12 lg:w-3/4"}>
                    <CardHeader>
                        <CardTitle>Recently Add Clients</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[100px]">Name</TableHead>
                                    <TableHead>Age</TableHead>
                                    <TableHead>Last Visit</TableHead>
                                    <TableHead className="text-right">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {data.data.map((patient, key) => (
                                    <TableRow key={key}>
                                        <TableCell className="font-bold">
                                            <NavLink to={`/patient/${patient.id}`} className={'hover:underline'}>
                                                {patient.first_name} {patient.last_name}
                                            </NavLink>
                                        </TableCell>
                                        <TableCell>{client_age(patient.dob)}</TableCell>
                                        <TableCell>{client_last_visit(patient.last_visit)}</TableCell>
                                        <TableCell className="text-right">{ capitalize(patient.status) }</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                    <CardFooter className={'flex justify-center'}>
                        <CardAction>
                            <PaginationBlock total_pages={data.pages} limit={data.limit} page={data.page} setPage={setPage} setLimit={setLimit} />
                        </CardAction>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}