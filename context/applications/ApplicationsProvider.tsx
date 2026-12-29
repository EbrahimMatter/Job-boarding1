import { useState } from "react";
import JobsContext from "./ApplicationsContext";
import { CandidateData } from "@/data/CandidateData";
import { getCandidate } from "@/utils";
import { Application, Job ,Candidate } from "@/types";

type Props={
  jobs: Job[] , applications : Application[],candidates : Candidate[],children: React.ReactNode 
}

const JobsProvider = ({jobs,applications =[],candidates, children }: Props ) => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [jobFilter, setJobFilter] = useState<string>("ALL");
  const [jobState, setJobs] = useState<Job[]>(jobs);
  const [applicationsState,setApplications] = useState<Application[]>(applications);
  const [candidatesState] = useState<Candidate[]>(candidates);

  const filteredApplications = applicationsState.filter(app => {
    const candidate = getCandidate(app.candidateId, candidatesState);
    const matchesSearch = !search || (candidate && (
      candidate.name.toLowerCase().includes(search.toLowerCase()) ||
      candidate.email.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase())
    ));
    const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter;
    const matchesJob = jobFilter === 'ALL' || app.jobId === jobFilter;
    return matchesSearch && matchesStatus && matchesJob;
  });


  return (
    <JobsContext.Provider
      value={{
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        jobFilter,
        setJobFilter,
        filteredApplications,
        jobs : jobState,
        setJobs,
        applications : applicationsState,
        setApplications,
        candidates: candidatesState,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
};

export default JobsProvider;
