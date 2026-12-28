import AdminPageHeader from "@/components/common/AdminPageHeader";
import { ApplicationsData } from "@/data/ApplicationsData";
import ApplicationsListingWrapper from "@/components/applications/ApplicationsListingWrapper";
import { getJob } from "@/services/job/job.services";
import JobNotFound from "@/components/jobs/JobNotFound";

async function ApplicationsManagementPage() {
  const result = await getJob();
  if(!result.success){
    return <JobNotFound />
  }
  const {data} = result
  return (
    <>
      <AdminPageHeader
        title="APPLICATIONS"
        subtitle={`${ApplicationsData.length} ACTIVE APPLICATIONS`}
        actionButtonLink="/dashboard/users"
        actionButtonVariant="outline"
        actionButtonText="VIEW ALL USERS →"
      />
      <ApplicationsListingWrapper jobs={data}  />
    </>
  );
}

export default ApplicationsManagementPage;
