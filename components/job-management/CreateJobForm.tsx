"use client";
import { Input } from "../ui/input";
import { BrutalSelect } from "../BrutalUI";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { TextArea } from "../ui/textarea";
import handleCreateJob, {
  CreateJobState,
} from "@/app/actions/jobs/createJob.action";
import { useActionState } from "react";
import { error } from "console";

const initialState: CreateJobState = {};

function CreateJobForm() {
  const [state, formAction, pendding] = useActionState(
    handleCreateJob,
    initialState,
  );
  const navigate = useRouter();
  return (
    <form action={formAction} className="mt-8 brutal-border p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="JOB TITLE"
          placeholder="e.g. SENIOR FRONTEND ENGINEER"
          error={state?.errors?.title?.[0]}
          name="title"
        />
        <Input
          error={state?.errors?.company?.[0]}
          label="COMPANY"
          placeholder="e.g. NEXUS LABS"
          name="company"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Input
          error={state?.errors?.location?.[0]}
          label="LOCATION"
          placeholder="e.g. REMOTE"
          name="location"
        />
        <BrutalSelect
          error={state?.errors?.type?.[0]}
          label="TYPE"
          name="type"
          options={[
            { value: "FULL-TIME", label: "FULL-TIME" },
            { value: "PART-TIME", label: "PART-TIME" },
            { value: "CONTRACT", label: "CONTRACT" },
            { value: "FREELANCE", label: "FREELANCE" },
          ]}
        />
        <Input
          error={state?.errors?.salary?.[0]}
          label="SALARY RANGE"
          placeholder="e.g. $140K–$180K"
          name="salary"
        />
      </div>

      <Input
        error={state?.errors?.tags?.[0]}
        label="TAGS (COMMA SEPARATED)"
        placeholder="e.g. REACT, TYPESCRIPT, WEBGL"
        name="tags"
      />

      <div>
        <label className="font-heading text-xs font-bold uppercase block mb-2">
          DESCRIPTION
        </label>
        <TextArea
          name="description"
          placeholder="Describe the role, responsibilities, and what makes it exciting..."
          error={state?.errors?.description?.[0]}
        ></TextArea>
      </div>

      <div>
        <label className="font-heading text-xs font-bold uppercase block mb-2">
          REQUIREMENTS (ONE PER LINE)
        </label>
        <TextArea
          placeholder={
            "5+ years React\nTypeScript expert\nSystem design skills"
          }
          name="requirements"
          error={state?.errors?.requirements?.[0]}
        ></TextArea>
      </div>

      <div className="flex gap-0 pt-4 border-t-3 border-foreground">
        <Button type="submit" variant="accent">
          PUBLISH JOB
        </Button>
        <Button
          type="button"
          variant="outline"
          className="border-l-0"
          onClick={() => navigate.push("/dashboard/jobs")}
        >
          CANCEL
        </Button>
      </div>
    </form>
  );
}

export default CreateJobForm;
