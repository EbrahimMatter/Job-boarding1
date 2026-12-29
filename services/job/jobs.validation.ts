import { z } from "zod";

export const createJobSchema = z.object({
  title: z.string().trim().min(1, "Job title is required"),

  company: z.string().trim().min(1, "Company name is required"),

  location: z.string().trim().min(1, "Location is required"),

  type: z.enum(["FULL-TIME", "PART-TIME", "CONTRACT", "FREELANCE"]),

  salary: z.string().trim().min(1, "Salary is required"),

  tags: z.array(z.string()).min(1, "tags are wrong"),

  description: z.string().trim().min(1, "Description is required"),

  requirements: z
    .array(z.string().min(1, "requirements are error"))
    .min(1, "requirements are error"),
});

export type CreateJobInput = z.infer<typeof createJobSchema>;
