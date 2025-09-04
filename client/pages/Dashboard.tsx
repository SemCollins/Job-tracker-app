import { Link, useNavigate } from "react-router-dom";
import { useJobs } from "@/context/JobsContext";
import JobCard from "@/components/jobs/JobCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRef } from "react";

export default function Dashboard() {
  const { jobs, importFromJson, exportToJson } = useJobs();
  const nav = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const counts = jobs.reduce(
    (acc, j) => {
      acc.total++;
      acc[j.status]++;
      return acc;
    },
    { total: 0, Applied: 0, Interviewing: 0, Offer: 0, Rejected: 0 } as Record<string, number>,
  );

  const handleExport = () => {
    const data = exportToJson();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jobs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (file: File) => {
    const text = await file.text();
    const res = importFromJson(text);
    if (!res.success) alert(res.error ?? "Import failed");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Track all your job applications in one place.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => fileRef.current?.click()}>Import</Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleImport(f);
              e.currentTarget.value = "";
            }}
          />
          <Button variant="outline" onClick={handleExport}>Export</Button>
          <Button onClick={() => nav("/add")}>Add Job</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard label="Total" value={counts.total} />
        <StatCard label="Applied" value={counts.Applied} color="text-blue-600" />
        <StatCard label="Interviewing" value={counts.Interviewing} color="text-amber-600" />
        <StatCard label="Offer" value={counts.Offer} color="text-emerald-600" />
        <StatCard label="Rejected" value={counts.Rejected} color="text-rose-600" />
      </div>

      {jobs.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="text-xs uppercase text-muted-foreground">{label}</div>
        <div className={`text-2xl font-semibold ${color ?? ""}`}>{value}</div>
      </CardContent>
    </Card>
  );
}

function EmptyState() {
  return (
    <div className="rounded-lg border bg-card p-8 text-center">
      <h3 className="text-lg font-semibold mb-2">No applications yet</h3>
      <p className="text-muted-foreground mb-4">Start by adding your first job application.</p>
      <Link to="/add" className="inline-block">
        <Button>Add Job</Button>
      </Link>
    </div>
  );
}
