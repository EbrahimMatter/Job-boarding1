import AdminPageHeader from "@/components/common/AdminPageHeader";
import JobManagementTable from "@/components/job-management/JobManagementTable";
import { getJob } from "@/services/job/job.services";

async function JobsManagementPage() {
  const result = await getJob();
  if(!result.success){
    return <div>Error Loading Jobs</div>;
  }
  const {data } = result;

  return (
    
    <>
      <AdminPageHeader
        title="JOB POSTS"
        subtitle={`${data.length} ACTIVE LISTINGS`}
        actionButtonLink="/dashboard/jobs/new"
        actionButtonVariant="accent"
        actionButtonText="+ CREATE JOB"
      />
      <JobManagementTable jobs={data} />
    </>
  );
}

export default JobsManagementPage;
