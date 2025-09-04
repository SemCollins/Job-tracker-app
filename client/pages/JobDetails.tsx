import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useJobs } from "@/context/JobsContext";
import JobForm, { JobFormValues } from "@/components/jobs/JobForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function JobDetails() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const { jobs, update, remove } = useJobs();
  const job = useMemo(() => jobs.find((j) => j.id === id), [jobs, id]);
  const [editing, setEditing] = useState(false);

  if (!job) {
    return (
      <div className="rounded-lg border bg-card p-8 text-center">
        <h3 className="text-lg font-semibold mb-2">Job not found</h3>
        <Button variant="outline" onClick={() => nav("/")}>Back to Dashboard</Button>
      </div>
    );
  }

  const handleUpdate = (values: JobFormValues) => {
    update({ ...job, ...values });
    setEditing(false);
  };

  const handleDelete = () => {
    const ok = confirm("Delete this application? This cannot be undone.");
    if (!ok) return;
    remove(job.id);
    nav("/");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">{job.title}</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setEditing((v) => !v)}>
            {editing ? "Cancel" : "Edit"}
          </Button>
          <Button variant="destructive" onClick={handleDelete}>Delete</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          {editing ? (
            <JobForm initial={job} onSubmit={handleUpdate} submitLabel="Save Changes" />
          ) : (
            <div className="space-y-4">
              <Row label="Company" value={job.company} />
              <Row label="Job Title" value={job.title} />
              <Row label="Status" value={job.status} />
              <Row label="Applied Date" value={new Date(job.date).toLocaleDateString()} />
              {job.notes && <Row label="Notes" value={job.notes} multiline />}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value, multiline }: { label: string; value: string; multiline?: boolean }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="text-sm font-medium text-muted-foreground">{label}</div>
      <div className={`col-span-2 ${multiline ? "whitespace-pre-wrap" : ""}`}>{value}</div>
    </div>
  );
}
