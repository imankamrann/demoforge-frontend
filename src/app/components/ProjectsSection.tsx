import { GitBranch, GitCommit, MoreHorizontal } from "lucide-react";

interface Project {
  id: string;
  name: string;
  previewUrl: string;
  deploymentsCount: number;
  capturesCount: number;
  branch: string;
  commit: string;
  status: "Ready" | "Building" | "Error";
  lastDeployment: string;
}

const projects: Project[] = [
  {
    id: "1",
    name: "my-portfolio",
    previewUrl:
      "https://images.unsplash.com/photo-1720962158813-29b66b8e23e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHAlMjBkYXNoYm9hcmQlMjBkYXJrJTIwVUl8ZW58MXx8fHwxNzczNDg1MDI0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    deploymentsCount: 3,
    capturesCount: 12,
    branch: "main",
    commit: "a3f2c1d",
    status: "Ready",
    lastDeployment: "2h ago",
  },
  {
    id: "2",
    name: "api-service",
    previewUrl:
      "https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzczNTAyNDU4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    deploymentsCount: 7,
    capturesCount: 5,
    branch: "main",
    commit: "b7e4a2f",
    status: "Ready",
    lastDeployment: "5h ago",
  },
  {
    id: "3",
    name: "frontend-v2",
    previewUrl:
      "https://images.unsplash.com/photo-1568716353609-12ddc5c67f04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RlJTIwZWRpdG9yJTIwdGVybWluYWwlMjBkZXZlbG9wZXIlMjB0b29sc3xlbnwxfHx8fDE3NzM1MjQ5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    deploymentsCount: 2,
    capturesCount: 9,
    branch: "feature/redesign",
    commit: "c9d3e5b",
    status: "Building",
    lastDeployment: "1d ago",
  },
  {
    id: "4",
    name: "sandbox-infra",
    previewUrl:
      "https://images.unsplash.com/photo-1667984390553-7f439e6ae401?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjBpbmZyYXN0cnVjdHVyZSUyMGRlcGxveW1lbnQlMjBjbG91ZHxlbnwxfHx8fDE3NzM1MjQ5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    deploymentsCount: 5,
    capturesCount: 20,
    branch: "main",
    commit: "d1f6a8c",
    status: "Ready",
    lastDeployment: "3d ago",
  },
];

interface ProjectsSectionProps {
  searchQuery: string;
  viewMode: "grid" | "list" | "graph";
  onProjectSelect?: (projectId: string) => void;
}

export function ProjectsSection({ searchQuery, viewMode, onProjectSelect }: ProjectsSectionProps) {
  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (viewMode === "list") {
    return (
      <div className="font-['Inter',sans-serif]">
        <div className="border border-border rounded-2xl bg-card overflow-hidden">
          {filtered.map((project, index) => (
            <div
              key={project.id}
              onClick={() => onProjectSelect?.(project.id)}
              className={`flex items-center gap-4 px-5 py-4 hover:bg-secondary/30 transition-colors cursor-pointer ${
                index !== filtered.length - 1 ? "border-b border-border" : ""
              }`}
            >
              {/* Preview thumbnail */}
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                <img
                  src={project.previewUrl}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-[14px] text-foreground">{project.name}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <GitBranch size={10} /> {project.branch}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <GitCommit size={10} /> {project.commit}
                  </span>
                </div>
              </div>
              {/* Stats */}
              <div className="flex items-center gap-6 text-[12px] text-muted-foreground">
                <span>{project.deploymentsCount} deployments</span>
                <span>{project.capturesCount} captures</span>
                <span>{project.lastDeployment}</span>
              </div>
              {/* Status */}
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    project.status === "Ready"
                      ? "bg-[#3a7a5c]"
                      : project.status === "Building"
                      ? "bg-yellow-500"
                      : "bg-destructive"
                  }`}
                />
                <span className="text-[12px] text-muted-foreground">{project.status}</span>
              </div>
              <button className="text-muted-foreground hover:text-foreground transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="font-['Inter',sans-serif]">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {filtered.map((project) => (
          <div
            key={project.id}
            onClick={() => onProjectSelect?.(project.id)}
            className="rounded-2xl overflow-hidden border border-border bg-card hover:border-[#3a7a5c]/40 transition-all cursor-pointer group"
          >
            {/* Preview image */}
            <div className="h-[180px] overflow-hidden bg-secondary relative">
              <img
                src={project.previewUrl}
                alt={project.name}
                className="w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-[1.01] transition-all duration-300"
              />
              {/* Status badge */}
              <div className="absolute top-3 right-3">
                <span
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] backdrop-blur-sm ${
                    project.status === "Ready"
                      ? "bg-[#3a7a5c]/20 text-[#5aaa8c] border border-[#3a7a5c]/30"
                      : project.status === "Building"
                      ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                      : "bg-destructive/20 text-destructive border border-destructive/30"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      project.status === "Ready"
                        ? "bg-[#3a7a5c]"
                        : project.status === "Building"
                        ? "bg-yellow-500"
                        : "bg-destructive"
                    }`}
                  />
                  {project.status}
                </span>
              </div>
            </div>

            {/* Info footer */}
            <div className="px-5 py-4 flex items-start justify-between">
              <div>
                <p className="text-[15px] text-foreground">{project.name}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-[12px] text-muted-foreground">
                    {project.deploymentsCount} Deployments
                  </span>
                  <span className="text-muted-foreground/40 text-[10px]">•</span>
                  <span className="text-[12px] text-muted-foreground">
                    {project.capturesCount} Captures
                  </span>
                  <span className="text-muted-foreground/40 text-[10px]">•</span>
                  <span className="text-[12px] text-muted-foreground">{project.lastDeployment}</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground/70">
                    <GitBranch size={10} /> {project.branch}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground/70">
                    <GitCommit size={10} /> {project.commit}
                  </span>
                </div>
              </div>
              <button className="text-muted-foreground hover:text-foreground transition-colors p-1 -mr-1 mt-0.5">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="xl:col-span-2 py-16 text-center text-muted-foreground text-[14px]">
            No projects match &quot;{searchQuery}&quot;
          </div>
        )}
      </div>
    </div>
  );
}
