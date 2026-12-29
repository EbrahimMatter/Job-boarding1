import AdminPageHeader from "@/components/common/AdminPageHeader";
import UsersListingWrapper from "@/components/users/UsersListingWrapper";
import { getJob } from "@/services/job/job.services";
import { getApplications } from "@/services/application/application.services";
import { getCandidate } from "@/services/users/user.services";

async function UsersPage() {
  const result = await getJob()
  const applicationResult = await getApplications()
  const candidatesResult = await getCandidate()
  if(!result.success){
    return <div>Error Loading jobs</div>
  }
  if(!applicationResult.success){
    return <div>Error Loading Applications</div>
  }
  if(!candidatesResult.success){
    return <div>Error Loading Candidates</div>
  }
  const {data : applications} = applicationResult
  const {data: jobs} = result
  const {data : candidates} = candidatesResult
  return (
    <>
      <AdminPageHeader
        title="USERS"
        subtitle={`${candidates.length} ACTIVE USERS`}
        actionButtonLink="/dashboard/users/new"
        actionButtonVariant="accent"
        actionButtonText="+ CREATE USER"
      />
      <UsersListingWrapper jobs={jobs} applications={applications} candidates={ candidates} />
    </>
  );
}

export default UsersPage;