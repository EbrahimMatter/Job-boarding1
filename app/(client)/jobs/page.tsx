import JobsListingWrapper from "@/components/jobs/JobsListingWrapper";
import { getJob } from "@/services/job/job.services";

async function JobsPage() {
  const result = await getJob();
  if(!result.success){
    return <div>Error Loading Jobs</div>;
  }
  const {data} = result;
  return <JobsListingWrapper jobs={data} />;
}

export default JobsPage;
