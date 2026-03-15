import { GitBranch, GitCommit, ExternalLink, RotateCcw, Eye } from "lucide-react";

interface DeploymentCardProps {
  name: string;
  url: string;
  previewUrl: string;
  branch: string;
  commit: string;
  commitMessage: string;
  status: "Ready" | "Building" | "Error";
  createdAt: string;
  author: string;
}

export function DeploymentCard({
  name,
  url,
  previewUrl,
  branch,
  commit,
  commitMessage,
  status,
  createdAt,
  author,
}: DeploymentCardProps) {
  const statusColor =
    status === "Ready"
      ? "bg-accent"
      : status === "Building"
      ? "bg-yellow-500"
      : "bg-destructive";

  return (
    <div className="border border-border rounded-2xl bg-card overflow-hidden font-['Inter',sans-serif]">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <h3 className="font-['DM_Serif_Display',serif] text-[18px] text-foreground">
          Production Deployment
        </h3>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-4 py-2 text-[13px] text-muted-foreground border border-border rounded-full hover:bg-secondary transition-colors">
            <GitBranch size={13} />
            Repository
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 text-[13px] text-muted-foreground border border-border rounded-full hover:bg-secondary transition-colors">
            <RotateCcw size={13} />
            Instant Rollback
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 text-[13px] bg-foreground text-background rounded-full hover:opacity-90 transition-opacity">
            <Eye size={13} />
            Visit
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex gap-6 p-6">
        {/* Preview */}
        <div className="w-[320px] min-w-[320px] rounded-xl overflow-hidden border border-border bg-secondary">
          <img
            src={previewUrl}
            alt="Deployment preview"
            className="w-full h-[180px] object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4 min-w-0">
          <div>
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
              Deployment
            </span>
            <p className="text-[13px] text-foreground mt-1 truncate">{name}</p>
          </div>
          <div>
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
              Domains
            </span>
            <div className="flex items-center gap-3 mt-1">
              <a
                href="#"
                className="text-[13px] text-foreground hover:underline flex items-center gap-1"
              >
                {url} <ExternalLink size={11} />
              </a>
            </div>
          </div>
          <div className="flex gap-8">
            <div>
              <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
                Status
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className={`w-2 h-2 rounded-full ${statusColor}`} />
                <span className="text-[13px] text-foreground">{status}</span>
              </div>
            </div>
            <div>
              <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
                Created
              </span>
              <p className="text-[13px] text-foreground mt-1">
                {createdAt} by {author}
              </p>
            </div>
          </div>
          <div>
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
              Source
            </span>
            <div className="flex items-center gap-3 mt-1">
              <span className="flex items-center gap-1 text-[13px] text-foreground">
                <GitBranch size={13} /> {branch}
              </span>
              <span className="flex items-center gap-1 text-[13px] text-muted-foreground">
                <GitCommit size={13} /> {commit} {commitMessage}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
