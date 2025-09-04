import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import { Job } from "@/types/job";
import { loadJobs, saveJobs } from "@/utils/storage";

interface State {
  jobs: Job[];
}

type Action =
  | { type: "add"; job: Job }
  | { type: "update"; job: Job }
  | { type: "remove"; id: string }
  | { type: "set"; jobs: Job[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":
      return { jobs: [action.job, ...state.jobs] };
    case "update":
      return { jobs: state.jobs.map((j) => (j.id === action.job.id ? action.job : j)) };
    case "remove":
      return { jobs: state.jobs.filter((j) => j.id !== action.id) };
    case "set":
      return { jobs: [...action.jobs] };
    default:
      return state;
  }
}

interface Ctx extends State {
  add(job: Omit<Job, "id">): string;
  update(job: Job): void;
  remove(id: string): void;
  importFromJson(json: string): { success: boolean; error?: string };
  exportToJson(): string;
}

const JobsContext = createContext<Ctx | null>(null);

export function JobsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { jobs: [] });

  useEffect(() => {
    const restored = loadJobs<Job[]>() || [];
    dispatch({ type: "set", jobs: restored });
  }, []);

  useEffect(() => {
    saveJobs(state.jobs);
  }, [state.jobs]);

  const add = useCallback((job: Omit<Job, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const withId: Job = { id, ...job };
    dispatch({ type: "add", job: withId });
    return id;
  }, []);

  const update = useCallback((job: Job) => dispatch({ type: "update", job }), []);
  const remove = useCallback((id: string) => dispatch({ type: "remove", id }), []);

  const importFromJson = useCallback((json: string) => {
    try {
      const parsed = JSON.parse(json);
      if (!Array.isArray(parsed)) {
        return { success: false, error: "Invalid format: expected an array" };
      }
      // Basic validation
      const cleaned: Job[] = parsed
        .map((j) => ({
          id: String(j.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
          company: String(j.company ?? ""),
          title: String(j.title ?? ""),
          status: ["Applied", "Interviewing", "Offer", "Rejected"].includes(j.status)
            ? j.status
            : "Applied",
          date: String(j.date ?? new Date().toISOString().slice(0, 10)),
          notes: j.notes ? String(j.notes) : undefined,
        }))
        .filter((j) => j.company && j.title);

      dispatch({ type: "set", jobs: cleaned });
      return { success: true };
    } catch (e) {
      return { success: false, error: "Failed to parse JSON" };
    }
  }, []);

  const exportToJson = useCallback(() => JSON.stringify(state.jobs, null, 2), [state.jobs]);

  const value = useMemo(
    () => ({ jobs: state.jobs, add, update, remove, importFromJson, exportToJson }),
    [state.jobs, add, update, remove, importFromJson, exportToJson],
  );

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>;
}

export function useJobs() {
  const ctx = useContext(JobsContext);
  if (!ctx) throw new Error("useJobs must be used within JobsProvider");
  return ctx;
}
