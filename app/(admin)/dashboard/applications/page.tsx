import AdminPageHeader from "@/components/common/AdminPageHeader";
import ApplicationsListingWrapper from "@/components/applications/ApplicationsListingWrapper";
import { getJob } from "@/services/job/job.services";
import JobNotFound from "@/components/jobs/JobNotFound";
import { getApplications } from "@/services/application/application.services";
import { getCandidate } from "@/services/users/user.services";

async function ApplicationsManagementPage() {
  const jobsResult = await getJob();
  const applicationResult = await getApplications();
  const candidatesResult = await getCandidate();
  if(!jobsResult.success){
    return <JobNotFound />
  }
  if(!applicationResult){
    return <div>Error loading Applications</div>
  }
  if(!candidatesResult.success){
    return <div>Error Loading Candidates</div>
  }
  const {data} = jobsResult
  const {data : applications} = applicationResult
  const {data : candidates}  = candidatesResult
  return (

    <>
      <AdminPageHeader
        title="APPLICATIONS"
        subtitle={`${applications.length} ACTIVE APPLICATIONS`}
        actionButtonLink="/dashboard/users"
        actionButtonVariant="outline"
        actionButtonText="VIEW ALL USERS →"
      />
      <ApplicationsListingWrapper jobs={data} applications={applications} candidates={candidates}  />
    </>
  );
}

export default ApplicationsManagementPage;
