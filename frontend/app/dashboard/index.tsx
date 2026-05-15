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
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import {client_age, client_last_visit} from "~/lib/utils";
import {NavLink} from "react-router";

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
type PatientLoaderData =  { data: Patient[]};

export function Dashboard({ data: loaderData }: { data: PatientLoaderData}) {
  return (
      <div className="flex items-center justify-center pt-16 pb-4">
        <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
          <Card size={"default"} className={"mx-auto w-3/4"}>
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
                  {loaderData.data.map((patient, key) => (
                      <TableRow key={key}>
                        <TableCell className="font-bold">
                          <NavLink to={`/patient/${patient.id}`} className={'hover:underline'}>
                            {patient.first_name} {patient.last_name}
                          </NavLink>
                        </TableCell>
                        <TableCell>{client_age(patient.dob)}</TableCell>
                        <TableCell>{client_last_visit(patient.last_visit)}</TableCell>
                        <TableCell className="text-right">$250.00</TableCell>
                      </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className={'flex justify-center'}>
              <CardAction>
                <NavLink to={'/patients'} className={'uppercase'}>View All Patients</NavLink>
              </CardAction>
            </CardFooter>
          </Card>
        </div>
      </div>
  );
}