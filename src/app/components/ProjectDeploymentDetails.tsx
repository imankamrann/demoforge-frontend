import React from "react";
import { Search, Plus, ExternalLink, GitBranch, GitCommit, CheckCircle2, Clock, XCircle, MoreHorizontal } from "lucide-react";

interface ProjectDeploymentDetailsProps {
  projectId: string;
  onDeploymentSelect?: (deploymentId: string) => void;
  onNewDeployment?: () => void;
}

export function ProjectDeploymentDetails({ projectId, onDeploymentSelect, onNewDeployment }: ProjectDeploymentDetailsProps) {
  const deployments = [
    {
      id: "dpl_Tz9Kx1mQ",
      url: "localhost:3001",
      project: "my-portfolio",
      branch: "main",
      commit: "a3f2c1d",
      commitMsg: "updated",
      environment: "sandbox",
      status: "Ready",
      created: "2m ago",
      duration: "32s",
    },
    {
      id: "dpl_Tz9Kx1mR",
      url: "localhost:3001",
      project: "my-portfolio",
      branch: "main",
      commit: "a3f2c1d",
      commitMsg: "updated",
      environment: "staging",
      status: "Building",
      created: "2m ago",
      duration: "32s",
    },
    {
      id: "dpl_Tz9Kx1mS",
      url: "localhost:3001",
      project: "my-portfolio",
      branch: "main",
      commit: "a3f2c1d",
      commitMsg: "updated",
      environment: "sandbox",
      status: "Ready",
      created: "2m ago",
      duration: "32s",
    },
    {
      id: "dpl_Tz9Kx1mT",
      url: "localhost:3001",
      project: "my-portfolio",
      branch: "main",
      commit: "a3f2c1d",
      commitMsg: "updated",
      environment: "staging",
      status: "Ready",
      created: "2m ago",
      duration: "32s",
    },
    {
      id: "dpl_Tz9Kx1mU",
      url: "localhost:3001",
      project: "my-portfolio",
      branch: "main",
      commit: "a3f2c1d",
      commitMsg: "updated",
      environment: "sandbox",
      status: "Error",
      created: "2m ago",
      duration: "32s",
    },
  ];

  return (
    <div className="flex flex-col gap-6 mt-2 pb-12">
      {/* Action Bar */}
      <div className="flex items-center gap-4">
        <div className="flex-1 flex items-center gap-4 px-6 py-4 bg-[#242424] border border-[#373938] rounded-[21px] text-muted-foreground focus-within:border-[#3a7a5c]/50 transition-colors">
          <Search size={20} className="flex-shrink-0" />
          <input
            type="text"
            placeholder="Search Deployments"
            className="flex-1 bg-transparent text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
          />
        </div>
        <button 
          onClick={onNewDeployment}
          className="flex items-center justify-center gap-2 px-8 py-4 bg-[#3a7a5c] hover:bg-[#4a8a6c] text-white rounded-[21px] text-[16px] font-medium transition-colors h-[58px]"
        >
          <Plus size={20} />
          New Deployment
        </button>
      </div>

      {/* Table */}
      <div className="border border-[#363636] rounded-[21px] bg-[#242424] overflow-hidden shadow-sm">
        <div className="grid grid-cols-[210px_minmax(250px,_1fr)_150px_130px_100px_60px] gap-4 items-center px-8 py-4 bg-[#2e2e2e]/20 border-b border-[#363636] text-[13px] font-medium text-muted-foreground tracking-widest uppercase">
          <div>Deployment</div>
          <div>Project / Commit</div>
          <div>Environment</div>
          <div>Status</div>
          <div className="text-right">Created</div>
          <div></div>
        </div>
        
        <div className="flex flex-col">
          {deployments.map((dep, i) => (
            <div 
              key={dep.id} 
              onClick={() => onDeploymentSelect?.(dep.id)}
              className={`grid grid-cols-[210px_minmax(250px,_1fr)_150px_130px_100px_60px] gap-4 items-center px-8 py-6 hover:bg-secondary/10 transition-colors cursor-pointer ${
                i !== deployments.length - 1 ? "border-b border-[#363636]" : ""
              }`}
            >
              {/* Deployment */}
              <div className="flex flex-col gap-1.5 min-w-0 pr-4">
                <span className="font-mono text-[15px] text-[#f5f5f3] font-medium truncate">{dep.id}</span>
                <a href={`http://${dep.url}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors w-fit">
                  {dep.url}
                  <ExternalLink size={12} />
                </a>
              </div>

              {/* Project / Commit */}
              <div className="flex flex-col gap-1.5 min-w-0 pr-4">
                <span className="text-[15px] text-[#f5f5f3] font-medium truncate">{dep.project}</span>
                <div className="flex items-center gap-2.5 text-[13px] text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <GitBranch size={12} />
                    <span>{dep.branch}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GitCommit size={12} />
                    <span className="font-mono">{dep.commit}</span>
                  </div>
                  <span className="truncate opacity-70 max-w-[120px]">{dep.commitMsg}</span>
                </div>
              </div>

              {/* Environment */}
              <div>
                <span className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[13px] capitalize ${
                  dep.environment === "sandbox" ? "bg-[#3a7a5c]/10 text-[#5aaa8c] border border-[#3a7a5c]/20" : "bg-[#f0b100]/10 text-[#fdc700] border border-[#f0b100]/20"
                }`}>
                  {dep.environment}
                </span>
              </div>

              {/* Status */}
              <div>
                <div className={`flex items-center gap-2 text-[14px] font-medium ${
                  dep.status === "Ready" ? "text-[#3a7a5c]" : dep.status === "Building" ? "text-[#f0b100]" : "text-destructive"
                }`}>
                  {dep.status === "Ready" && <CheckCircle2 size={16} />}
                  {dep.status === "Building" && <Clock size={16} />}
                  {dep.status === "Error" && <XCircle size={16} />}
                  {dep.status}
                </div>
              </div>

              {/* Created */}
              <div className="flex flex-col items-end gap-1">
                <span className="text-[14px] text-muted-foreground">{dep.created}</span>
                <span className="text-[13px] text-muted-foreground/60">{dep.duration}</span>
              </div>

              {/* Actions */}
              <div className="flex justify-end">
                <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-xl hover:bg-secondary">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
