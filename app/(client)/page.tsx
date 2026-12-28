import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturedJobs } from "@/components/landing/FeaturedJobs";
import { getJob } from "@/services/job/job.services";
import JobNotFound from "@/components/jobs/JobNotFound";

export default async function Home() {
  const result = await getJob();
  if (!result.success) {
    return <JobNotFound />;
  }
  const { data: jobs } = result;

  return (
    <>
      <HeroSection />
      <FeaturedJobs jobs={jobs} />
    </>
  );
}
