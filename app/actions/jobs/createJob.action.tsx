"use server";

import { createJob } from "@/services/job/job.services";
import type { CreateJobInput } from "@/services/job/jobs.validation";

export type CreateJobState = {
  errors?: {
    title?: string[];
    company?: string[];
    location?: string[];
    type?: string[];
    salary?: string[];
    tags?: string[];
    description?: string[];
    requirements?: string[];
  };
  message?: string;
};

export default async function handleCreateJob(
  prevState: CreateJobState,
  formData: FormData,
): Promise<CreateJobState> {
  const raw = Object.fromEntries(formData);

  const data = {
    ...raw,
    tags: (raw.tags as string).split(","),
    requirements: (raw.requirements as string).split("\n"),
  } as unknown as CreateJobInput;

  const result = await createJob(data);

  if (!result.success) {
    return {
      errors: result.errors,
    };
  }

  return {
    message: "Job created successfully!",
  };
}
