import { GitBranch, GitCommit, CheckCircle, Clock, AlertCircle, ExternalLink, MoreHorizontal } from "lucide-react";

interface Deployment {
  id: string;
  name: string;
  project: string;
  url: string;
  branch: string;
  commit: string;
  commitMessage: string;
  status: "Ready" | "Building" | "Error";
  createdAt: string;
  duration: string;
  environment: string;
}

const deployments: Deployment[] = [
  {
    id: "1",
    name: "dpl_Tz9Kx1mQ",
    project: "my-portfolio",
    url: "localhost:3001",
    branch: "main",
    commit: "a3f2c1d",
    commitMessage: "updated landing page",
    status: "Ready",
    createdAt: "2m ago",
    duration: "32s",
    environment: "sandbox",
  },
  {
    id: "2",
    name: "dpl_Bv4Rn8wP",
    project: "api-service",
    url: "localhost:3002",
    branch: "main",
    commit: "b7e4a2f",
    commitMessage: "fix auth flow",
    status: "Ready",
    createdAt: "1h ago",
    duration: "28s",
    environment: "sandbox",
  },
  {
    id: "3",
    name: "dpl_Cq7Ls3jH",
    project: "frontend-v2",
    url: "localhost:3003",
    branch: "feature/redesign",
    commit: "c9d3e5b",
    commitMessage: "add new UI components",
    status: "Building",
    createdAt: "3h ago",
    duration: "—",
    environment: "staging",
  },
  {
    id: "4",
    name: "dpl_Dw2Mt6kF",
    project: "sandbox-infra",
    url: "localhost:3004",
    branch: "main",
    commit: "d1f6a8c",
    commitMessage: "update dependencies",
    status: "Ready",
    createdAt: "6h ago",
    duration: "45s",
    environment: "sandbox",
  },
  {
    id: "5",
    name: "dpl_Ex5Nu9oG",
    project: "api-service",
    url: "localhost:3005",
    branch: "hotfix/token",
    commit: "e8a4c7f",
    commitMessage: "fix token expiry bug",
    status: "Error",
    createdAt: "1d ago",
    duration: "12s",
    environment: "sandbox",
  },
];

const envColors: Record<string, string> = {
  sandbox: "bg-[#3a7a5c]/20 text-[#5aaa8c] border-[#3a7a5c]/30",
  staging: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  production: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

export function DeploymentsList({ onDeploymentSelect }: { onDeploymentSelect?: (id: string) => void }) {
  return (
    <div className="font-['Inter',sans-serif]">
      <div className="border border-border rounded-2xl bg-card overflow-hidden">
        {/* Table header */}
        <div className="flex items-center gap-4 px-5 py-3 border-b border-border bg-secondary/20">
          <span className="text-[11px] text-muted-foreground uppercase tracking-wider w-[160px]">Deployment</span>
          <span className="text-[11px] text-muted-foreground uppercase tracking-wider flex-1">Project / Commit</span>
          <span className="text-[11px] text-muted-foreground uppercase tracking-wider w-[90px]">Environment</span>
          <span className="text-[11px] text-muted-foreground uppercase tracking-wider w-[80px]">Status</span>
          <span className="text-[11px] text-muted-foreground uppercase tracking-wider w-[80px] text-right">Created</span>
          <div className="w-6" />
        </div>

        {deployments.map((deployment, index) => {
          const StatusIcon =
            deployment.status === "Ready"
              ? CheckCircle
              : deployment.status === "Building"
              ? Clock
              : AlertCircle;
          const statusColor =
            deployment.status === "Ready"
              ? "text-[#3a7a5c]"
              : deployment.status === "Building"
              ? "text-yellow-500"
              : "text-destructive";

          return (
            <div
              key={deployment.id}
              onClick={() => onDeploymentSelect?.(deployment.name)}
              className={`flex items-center gap-4 px-5 py-4 hover:bg-secondary/30 transition-colors cursor-pointer ${
                index !== deployments.length - 1 ? "border-b border-border" : ""
              }`}
            >
              {/* Deployment ID */}
              <div className="w-[160px] min-w-0">
                <p className="text-[13px] text-foreground font-mono truncate">{deployment.name}</p>
                <a
                  href="#"
                  className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-0.5 mt-0.5 truncate"
                >
                  {deployment.url} <ExternalLink size={9} className="flex-shrink-0 ml-0.5" />
                </a>
              </div>

              {/* Project / Commit */}
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-foreground truncate">{deployment.project}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <GitBranch size={10} /> {deployment.branch}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <GitCommit size={10} /> {deployment.commit}
                  </span>
                  <span className="text-[11px] text-muted-foreground truncate">{deployment.commitMessage}</span>
                </div>
              </div>

              {/* Environment */}
              <div className="w-[90px]">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] border ${
                    envColors[deployment.environment] ?? envColors.sandbox
                  }`}
                >
                  {deployment.environment}
                </span>
              </div>

              {/* Status */}
              <div className="w-[80px] flex items-center gap-1.5">
                <StatusIcon size={13} className={statusColor} />
                <span className={`text-[12px] ${statusColor}`}>{deployment.status}</span>
              </div>

              {/* Created */}
              <div className="w-[80px] text-right">
                <p className="text-[12px] text-muted-foreground">{deployment.createdAt}</p>
                <p className="text-[11px] text-muted-foreground/60 mt-0.5">{deployment.duration}</p>
              </div>

              {/* Actions */}
              <button className="w-6 text-muted-foreground hover:text-foreground transition-colors">
                <MoreHorizontal size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
