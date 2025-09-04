import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Job, JobStatus } from "@/types/job";

export interface JobFormValues {
  company: string;
  title: string;
  status: JobStatus;
  date: string;
  notes?: string;
}

export default function JobForm({
  initial,
  onSubmit,
  submitLabel = "Save Job",
}: {
  initial?: Partial<Job>;
  onSubmit: (values: JobFormValues) => void;
  submitLabel?: string;
}) {
  const [values, setValues] = useState<JobFormValues>({
    company: initial?.company ?? "",
    title: initial?.title ?? "",
    status: (initial?.status as JobStatus) ?? "Applied",
    date: initial?.date ?? new Date().toISOString().slice(0, 10),
    notes: initial?.notes ?? "",
  });

  const handleChange = (key: keyof JobFormValues, val: string) =>
    setValues((v) => ({ ...v, [key]: val }));

  const disabled = !values.company || !values.title || !values.date;

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (disabled) return;
        onSubmit(values);
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Company</label>
          <Input
            placeholder="Acme Corp"
            value={values.company}
            onChange={(e) => handleChange("company", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Job Title</label>
          <Input
            placeholder="Frontend Engineer"
            value={values.title}
            onChange={(e) => handleChange("title", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <Select
            value={values.status}
            onValueChange={(v) => handleChange("status", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Applied">Applied</SelectItem>
              <SelectItem value="Interviewing">Interviewing</SelectItem>
              <SelectItem value="Offer">Offer</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Application Date</label>
          <Input
            type="date"
            value={values.date}
            onChange={(e) => handleChange("date", e.target.value)}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Notes</label>
        <Textarea
          placeholder="Anything important about this application..."
          value={values.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          className="min-h-28"
        />
      </div>
      <div className="flex gap-3">
        <Button type="submit" disabled={disabled} className="px-6">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
