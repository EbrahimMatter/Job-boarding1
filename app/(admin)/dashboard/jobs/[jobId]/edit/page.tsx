import AdminPageHeader from "@/components/common/AdminPageHeader";
import EditJobForm from "@/components/job-management/EditJobForm";
import { getJobById } from "@/services/job/job.services";
import NotFound from "@/components/jobs/JobNotFound";
type Props = {
  params: Promise<{ jobId: string }>;
};

async function EditJobPage({ params }: Props) {
  const { jobId } = await params;
  const result = await getJobById(jobId);
  if(!result.success){
    return <NotFound />;
  }
  const {data} = result;
  if(!data){
    return <NotFound />;
  }
  return (
    <>
      <AdminPageHeader
        title="EDIT JOB"
        subtitle={`ID: ${data.id} — ${data.title}`}
        actionButtonLink="/dashboard/jobs"
        actionButtonVariant="outline"
        actionButtonText="← BACK"
      />
      <EditJobForm job={data} />
    </>
  );
}

export default EditJobPage;
