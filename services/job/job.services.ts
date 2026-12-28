import { JobsData } from "@/data";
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

export async function getJob() {
  return {
    success: true,
    data: JobsData,
  };
  // return{
  //   success: false,
  //   errors: "Error Loading Jobs",
  // }
}

export async function getJobById(id: string) {
  const job = JobsData.find((job) => job.id === id);
  if (!job) {
    return {
      success: false,
      errors: "Job not found",
    };
  }
  return {
    success: true,
    data: job,
  };
}
