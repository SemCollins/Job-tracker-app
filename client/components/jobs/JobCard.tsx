import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Job } from "@/types/job";

function statusColor(status: Job["status"]) {
  switch (status) {
    case "Applied":
      return "bg-blue-100 text-blue-700 border-blue-200";
    case "Interviewing":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "Offer":
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "Rejected":
      return "bg-rose-100 text-rose-700 border-rose-200";
  }
}

export default function JobCard({ job }: { job: Job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="block">
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center justify-between gap-2">
            <span className="truncate">{job.title}</span>
            <Badge variant="outline" className={statusColor(job.status)}>
              {job.status}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground flex items-center justify-between">
          <span className="font-medium text-foreground truncate pr-4">{job.company}</span>
          <span>{new Date(job.date).toLocaleDateString()}</span>
        </CardContent>
      </Card>
    </Link>
  );
}
