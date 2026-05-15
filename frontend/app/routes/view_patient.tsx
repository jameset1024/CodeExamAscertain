import React from "react";
import { useNavigate } from "react-router";
import type { Route } from "./+types/view_patient";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { client_age } from "~/lib/utils";

type Patient = {
  id: number;
  first_name: string;
  last_name: string;
  dob: string;
  email: string;
  phone_type: string;
  phone_number: string;
  street_address: string;
  city: string;
  state: string;
  zip_code: string;
  blood_type: string | null;
  conditions: string | null;
  allergies: string | null;
  status: string;
  last_visit: string | null;
};

type Note = {
  id: number;
  note: string;
  created_at: string;
};

export function meta({}: Route.MetaArgs) {
  return [{ title: "View Patient" }];
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const [patient, notes] = await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/patients/${params.id}`).then((r) => r.json()),
    fetch(`${import.meta.env.VITE_API_URL}/patient/${params.id}/notes`).then((r) => r.json()),
  ]);
  return { patient, notes };
}

export default function ViewPatient({ loaderData }: Route.ComponentProps) {
  const { patient: initial, notes: initialNotes } = loaderData as { patient: Patient; notes: Note[] };

  const REQUIRED_FIELDS: (keyof Patient)[] = [
    "first_name", "last_name", "dob", "email",
    "phone_number", "street_address", "city", "state", "zip_code",
  ];

  const navigate = useNavigate();
  const [patient, setPatient] = React.useState<Patient>(initial);
  const [notes, setNotes] = React.useState<Note[]>(initialNotes);
  const [fieldErrors, setFieldErrors] = React.useState<Partial<Record<keyof Patient, string>>>({});
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = React.useState(false);
  const [noteText, setNoteText] = React.useState("");
  const [noteError, setNoteError] = React.useState<string | null>(null);
  const [summary, setSummary] = React.useState<string | null>(null);
  const [summaryLoading, setSummaryLoading] = React.useState(false);
  const [summaryError, setSummaryError] = React.useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPatient((prev) => ({ ...prev, [name]: value }));
    setSaveSuccess(false);
    if (fieldErrors[name as keyof Patient]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaveSuccess(false);

    const errors: Partial<Record<keyof Patient, string>> = {};
    for (const key of REQUIRED_FIELDS) {
      if (!patient[key]?.toString().trim()) {
        errors[key] = "This field is required.";
      }
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const res = await fetch(`${import.meta.env.VITE_API_URL}/patients/${patient.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patient),
    });

    if (res.ok) {
      setSaveSuccess(true);
    } else {
      const body = await res.json();
      setSaveError(body.detail ?? "Failed to save changes.");
    }
  };

  const handleDeletePatient = async () => {
    if (!window.confirm(`Delete ${patient.first_name} ${patient.last_name}? This cannot be undone.`)) return;

    const res = await fetch(`${import.meta.env.VITE_API_URL}/patients/${patient.id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      navigate("/patients");
    }
  };

  const handleDeleteNote = async (noteId: number) => {
    if (!window.confirm("Delete this note?")) return;

    const res = await fetch(`${import.meta.env.VITE_API_URL}/patient/${patient.id}/note/${noteId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    setNoteError(null);

    const res = await fetch(`${import.meta.env.VITE_API_URL}/patient/${patient.id}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note: noteText }),
    });

    if (res.ok) {
      const created = await res.json();
      setNotes((prev) => [created, ...prev]);
      setNoteText("");
    } else {
      const body = await res.json();
      setNoteError(body.detail ?? "Failed to add note.");
    }
  };

  const handleGenerateSummary = async () => {
    setSummaryLoading(true);
    setSummaryError(null);
    setSummary(null);

    const res = await fetch(`${import.meta.env.VITE_API_URL}/patients/${patient.id}/summary`);
    if (res.ok) {
      const data = await res.json();
      setSummary(data.summary);
    } else {
      setSummaryError("Failed to generate summary. Please try again.");
    }
    setSummaryLoading(false);
  };

  const field = (label: string, name: keyof Patient, type = "text", colSpan = false) => {
    const error = fieldErrors[name];
    return (
      <fieldset className={`flex flex-col gap-1 not-last-of-type:mb-4 ${colSpan ? "lg:col-span-2 col-span-1" : ""}`}>
        <label className="text-sm font-medium" htmlFor={name}>{label}</label>
        <input
          className={`border rounded px-3 py-2 text-sm ${error ? "border-red-500 bg-red-50" : ""}`}
          id={name}
          name={name}
          type={type}
          value={(patient[name] as string) ?? ""}
          onChange={handleChange}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </fieldset>
    );
  };

  return (
    <div className="mx-auto w-3/4 py-10 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{patient.first_name} {patient.last_name}</h1>
          <p className="text-sm text-gray-500">Age {client_age(patient.dob)} · {patient.status}</p>
        </div>
        <Button onClick={handleDeletePatient} className="bg-red-600 hover:bg-red-700 text-white">
          Delete Patient
        </Button>
      </div>

      {/* Patient Info */}
      <Card>
        <CardHeader>
          <CardTitle>Patient Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave}>
            <div className="lg:grid lg:grid-cols-2 lg:gap-4">
              {field("First Name", "first_name")}
              {field("Last Name", "last_name")}
              {field("Date of Birth", "dob", "date")}
              {field("Email", "email", "email")}
              <fieldset className="flex flex-col gap-1 not-last-of-type:mb-4">
                <label className="text-sm font-medium" htmlFor="phone_type">Phone Type</label>
                <select
                  className="border rounded px-3 py-2 text-sm"
                  id="phone_type"
                  name="phone_type"
                  value={patient.phone_type}
                  onChange={handleChange}
                >
                  <option value="mobile">Mobile</option>
                  <option value="home">Home</option>
                  <option value="work">Work</option>
                </select>
              </fieldset>
              {field("Phone Number", "phone_number", "tel")}
              {field("Street Address", "street_address", "text", true)}
              {field("City", "city")}
              {field("State", "state")}
              {field("Zip Code", "zip_code")}
              {field("Blood Type", "blood_type")}
              {field("Last Visit", "last_visit", "date")}
              <fieldset className="flex flex-col gap-1 not-last-of-type:mb-4">
                <label className="text-sm font-medium" htmlFor="status">Status</label>
                <select
                  className="border rounded px-3 py-2 text-sm"
                  id="status"
                  name="status"
                  value={patient.status}
                  onChange={handleChange}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </fieldset>
              <fieldset className="col-span-2 flex flex-col gap-1 not-last-of-type:mb-4">
                <label className="text-sm font-medium" htmlFor="allergies">
                  Allergies <span className="font-normal text-gray-400">(comma-separated, e.g. nuts,shellfish,pollen)</span>
                </label>
                <textarea
                  className="border rounded px-3 py-2 text-sm"
                  id="allergies"
                  name="allergies"
                  rows={2}
                  placeholder="e.g. nuts,shellfish,pollen"
                  value={patient.allergies ?? ""}
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="col-span-2 flex flex-col gap-1">
                <label className="text-sm font-medium" htmlFor="conditions">
                  Conditions <span className="font-normal text-gray-400">(comma-separated, e.g. asthma,diabetes)</span>
                </label>
                <textarea
                  className="border rounded px-3 py-2 text-sm"
                  id="conditions"
                  name="conditions"
                  rows={2}
                  placeholder="e.g. asthma,diabetes"
                  value={patient.conditions ?? ""}
                  onChange={handleChange}
                />
              </fieldset>
            </div>
            {saveError && <p className="mt-3 text-sm text-red-500">{saveError}</p>}
            {saveSuccess && <p className="mt-3 text-sm text-green-600">Changes saved.</p>}
            <div className="flex justify-end mt-6">
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <form onSubmit={handleAddNote} className="flex flex-col gap-2">
            <textarea
              className="border rounded px-3 py-2 text-sm w-full"
              rows={3}
              placeholder="Add a note..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              required
            />
            {noteError && <p className="text-sm text-red-500">{noteError}</p>}
            <div className="flex justify-end">
              <Button type="submit">Add Note</Button>
            </div>
          </form>

          <div className="flex flex-col gap-3">
            {notes.length === 0 && (
              <p className="text-sm text-gray-400">No notes yet.</p>
            )}
            {notes.map((n) => (
              <div key={n.id} className="border rounded p-3 flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <p className="text-sm">{n.note}</p>
                  <p className="text-xs text-gray-400">{new Date(n.created_at).toLocaleString()}</p>
                </div>
                <button
                  onClick={() => handleDeleteNote(n.id)}
                  className="text-xs text-red-400 hover:text-red-600 shrink-0"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Summary */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Clinical Summary</CardTitle>
          <Button onClick={handleGenerateSummary} disabled={summaryLoading}>
            {summaryLoading ? "Generating..." : summary ? "Regenerate" : "Generate Summary"}
          </Button>
        </CardHeader>
        <CardContent>
          {summaryLoading && (
            <p className="text-sm text-gray-400 animate-pulse">Generating clinical summary...</p>
          )}
          {summaryError && !summaryLoading && (
            <p className="text-sm text-red-500">{summaryError}</p>
          )}
          {summary && !summaryLoading && (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{summary}</p>
          )}
          {!summary && !summaryLoading && !summaryError && (
            <p className="text-sm text-gray-400">
              Click "Generate Summary" to create an AI-generated clinical summary from this patient's profile and notes.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
