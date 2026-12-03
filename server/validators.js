import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().trim().min(5, "Task title needs at least 5 characters").max(80, "Task title is too long"),
  description: z.string().trim().min(1, "Add a short description").max(500, "Description is too long"),
  assigneeId: z.string().min(1, "Choose who will do this task"),
  priority: z.enum(["Low", "Medium", "High"], { errorMap: () => ({ message: "Choose a priority" }) }),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a due date"),
  status: z.enum(["Not started", "In progress", "Done"], { errorMap: () => ({ message: "Choose a status" }) }),
});

export const employeeSchema = z.object({
  name: z.string().trim().min(3, "Name needs at least 3 characters"),
  email: z.string().trim().email("That email doesn't look right"),
  role: z.string().trim().min(1, "Enter a job title"),
  department: z.enum(["Engineering", "Design", "Operations", "Sales", "HR"], { errorMap: () => ({ message: "Choose a department" }) }),
  phone: z.string().trim().refine((v) => v === "" || /^[6-9]\d{9}$/.test(v), "Enter a 10-digit mobile number, or leave it empty").default(""),
});

export const passwordRule = z.string()
  .min(8, "Password needs at least 8 characters")
  .max(72, "Password is too long")
  .regex(/[A-Za-z]/, "Password needs at least one letter")
  .regex(/\d/, "Password needs at least one number");

export const registerSchema = z.object({
  name: z.string().trim().min(3, "Name needs at least 3 characters").max(60),
  email: z.string().trim().email("That email doesn't look right"),
  password: passwordRule,
});
export const loginSchema = z.object({ email: z.string().trim().email("That email doesn't look right"), password: z.string().min(1, "Enter your password") });
