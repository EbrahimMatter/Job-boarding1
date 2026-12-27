import {
  createJobSchema,
  CreateJobInput,
} from "@/services/job/jobs.validation";

export async function createJob(input: CreateJobInput) {
  const validated = createJobSchema.safeParse(input);

  if (!validated.success) {
    return {
      success: false,
      errors: validated.error.flatten().fieldErrors,
    };
  }

  return {
    success: true,
    data: validated.data,
  };
}
