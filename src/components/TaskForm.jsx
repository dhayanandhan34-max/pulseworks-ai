import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormField from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import ImagePicker from "@/components/ImagePicker";
import { useData } from "@/context/DataContext";
import { makeTaskSchema, PRIORITIES, STATUSES } from "@/lib/schemas";
import { todayISO } from "@/lib/utils";

const empty = { title: "", description: "", assigneeId: "", priority: "", dueDate: "", status: "" };

// Used by both "New task" and "Edit task" (React Hook Form + Zod).
export default function TaskForm({ defaultValues = empty, currentPicture = "", onSubmit, submitLabel, onCancel, allowPast = false, heading }) {
  const { employees } = useData();
  const [pic, setPic] = useState({ file: null, removed: false });
  const schema = useMemo(() => makeTaskSchema({ allowPast }), [allowPast]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{heading}</CardTitle>
        <CardDescription>Write clearly so the person knows what to do.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit((d) => onSubmit(d, pic))} noValidate>
        <CardContent className="space-y-4">
          <FormField id="title" label="Task title" error={errors.title?.message}>
            <Input id="title" placeholder="e.g. Send revised quote to client" aria-invalid={!!errors.title} {...register("title")} />
          </FormField>
          <FormField id="description" label="Description" error={errors.description?.message}>
            <Textarea id="description" placeholder="What needs to be done?" aria-invalid={!!errors.description} {...register("description")} />
          </FormField>
          <FormField id="assigneeId" label="Assigned to" error={errors.assigneeId?.message}>
            <Select id="assigneeId" aria-invalid={!!errors.assigneeId} {...register("assigneeId")}>
              <option value="">Choose a person</option>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name} ({e.role})</option>)}
            </Select>
            {employees.length === 0 && <p className="text-sm text-ink/60">Nobody in the team yet. <Link to="/app/team" className="font-semibold text-brand underline">Add a person on the team page</Link>.</p>}
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField id="priority" label="Priority" error={errors.priority?.message}>
              <Select id="priority" aria-invalid={!!errors.priority} {...register("priority")}>
                <option value="">Choose priority</option>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}
              </Select>
            </FormField>
            <FormField id="status" label="Status" error={errors.status?.message}>
              <Select id="status" aria-invalid={!!errors.status} {...register("status")}>
                <option value="">Choose status</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
              </Select>
            </FormField>
          </div>
          <FormField id="dueDate" label="Due date" error={errors.dueDate?.message}>
            <Input id="dueDate" type="date" min={allowPast ? undefined : todayISO()} aria-invalid={!!errors.dueDate} {...register("dueDate")} />
          </FormField>
          <ImagePicker label="Picture (optional)" currentUrl={currentPicture} file={pic.file} removed={pic.removed} onChange={setPic} />
        </CardContent>
        <CardFooter className="gap-3">
          <Button type="submit" size="lg" variant="accent" disabled={isSubmitting}>{isSubmitting ? "Saving…" : submitLabel}</Button>
          {onCancel
            ? <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
            : <Button type="button" variant="ghost" onClick={() => { reset(empty); setPic({ file: null, removed: false }); }}>Clear form</Button>}
        </CardFooter>
      </form>
    </Card>
  );
}
