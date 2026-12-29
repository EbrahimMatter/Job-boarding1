import DashboardStats from "@/components/dashboard/DashboardStats";
import RecentApplications from "@/components/dashboard/RecentApplications";
import { getJob } from "@/services/job/job.services";
import { getApplications } from "@/services/application/application.services";

 async function DashboardPage() {
  const result = await getJob();
  const applicationResult = await getApplications()
  if(!result.success){
    return <div>Error Loading Jobs</div>;
  }
  if(!applicationResult.success){
    return  <div>Error Loading application</div>;
  }
  const {data} = result;
  const {data : applications} = applicationResult
  const interviews = applications.filter(
    (c) => c.status === "INTERVIEW",
  ).length;

  const avgScore = (
    applications.reduce((s, c) => s + c.aiScore, 0) /
    applications.length
  ).toFixed(1);

  return (
    <>
      <h1 className="text-4xl font-heading font-bold">OVERVIEW</h1>
      <p className="font-mono text-sm text-muted-foreground mt-1">
        ADMIN DASHBOARD
      </p>

      <DashboardStats
        activeJobs={data.length}
        totalCandidates={applications.length}
        avgScore={avgScore}
        interviews={interviews}
      />
      <RecentApplications applications={applications} />
    </>
  );
}

export default DashboardPage;
