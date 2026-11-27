import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import FormField from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getUsers } from "@/api/client";
import { useFetch } from "@/api/useFetch";
import { saveTask } from "@/lib/tasks";

const today = () => new Date().toISOString().slice(0, 10);

// Task 4: Zod schema with a clear message for every rule.
const taskSchema = z.object({
  title: z.string().trim().min(1, "Give the task a title").min(5, "Use at least 5 characters"),
  description: z.string().trim().min(1, "Add a short description"),
  assignee: z.string().min(1, "Choose who owns this task"),
  priority: z.enum(["Low", "Medium", "High"], { errorMap: () => ({ message: "Choose a priority" }) }),
  dueDate: z.string().min(1, "Pick a due date").refine((d) => !d || d >= today(), "The due date can't be in the past"),
  status: z.enum(["Pending", "In Progress", "Completed"], { errorMap: () => ({ message: "Choose a status" }) }),
});

export default function CreateTask() {
  const [saved, setSaved] = useState(false);
  const { data: users, loading, error } = useFetch(getUsers);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", description: "", assignee: "", priority: "", dueDate: "", status: "" },
  });

  const onSubmit = (data) => {
    console.log("New task submitted:", data); // required output
    saveTask(data);
    setSaved(true);
    reset();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-extrabold text-forest">New task</h1>
      <p className="mt-1 text-ink/70">Every field is required. Press F12 and open the Console to see what gets submitted.</p>

      {saved && (
        <p role="status" className="mt-5 flex items-center gap-2 rounded-lg bg-forest-tint px-4 py-3 text-sm font-medium text-forest">
          <CheckCircle2 size={18} /> Task created. It now shows on your dashboard.
        </p>
      )}

      <Card className="mt-6">
        <CardHeader><CardTitle>Task details</CardTitle><CardDescription>Be specific so the owner knows what "done" looks like.</CardDescription></CardHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate onChange={() => saved && setSaved(false)}>
          <CardContent className="space-y-4">
            <FormField id="title" label="Task title" error={errors.title?.message}>
              <Input id="title" placeholder="e.g. Send revised quote to client" aria-invalid={!!errors.title} {...register("title")} />
            </FormField>
            <FormField id="description" label="Description" error={errors.description?.message}>
              <Textarea id="description" placeholder="What needs to happen?" aria-invalid={!!errors.description} {...register("description")} />
            </FormField>
            <FormField id="assignee" label="Assigned employee" error={errors.assignee?.message}>
              <Select id="assignee" aria-invalid={!!errors.assignee} disabled={loading || !!error} {...register("assignee")}>
                <option value="">{loading ? "Loading team…" : error ? "Couldn't load team" : "Select an employee"}</option>
                {users?.map((u) => <option key={u.id} value={u.name}>{u.name}</option>)}
              </Select>
              {error && <p className="text-sm text-danger">{error}</p>}
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="priority" label="Priority" error={errors.priority?.message}>
                <Select id="priority" aria-invalid={!!errors.priority} {...register("priority")}>
                  <option value="">Select priority</option><option>Low</option><option>Medium</option><option>High</option>
                </Select>
              </FormField>
              <FormField id="status" label="Task status" error={errors.status?.message}>
                <Select id="status" aria-invalid={!!errors.status} {...register("status")}>
                  <option value="">Select status</option><option>Pending</option><option>In Progress</option><option>Completed</option>
                </Select>
              </FormField>
            </div>
            <FormField id="dueDate" label="Due date" error={errors.dueDate?.message}>
              <Input id="dueDate" type="date" min={today()} aria-invalid={!!errors.dueDate} {...register("dueDate")} />
            </FormField>
          </CardContent>
          <CardFooter className="gap-3">
            <Button type="submit" size="lg" variant="accent" disabled={isSubmitting}>Create task</Button>
            <Button type="button" variant="ghost" onClick={() => { reset(); setSaved(false); }}>Clear form</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
