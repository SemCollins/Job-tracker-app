import JobForm, { JobFormValues } from "@/components/jobs/JobForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useJobs } from "@/context/JobsContext";
import { useNavigate } from "react-router-dom";

export default function AddJob() {
  const { add } = useJobs();
  const nav = useNavigate();

  const handleSubmit = (values: JobFormValues) => {
    const id = add(values);
    nav(`/jobs/${id}`);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Add Job</CardTitle>
        </CardHeader>
        <CardContent>
          <JobForm onSubmit={handleSubmit} submitLabel="Save Job" />
        </CardContent>
      </Card>
    </div>
  );
}
