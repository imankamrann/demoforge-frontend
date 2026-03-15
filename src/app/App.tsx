import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { ProjectsSection } from "./components/ProjectsSection";
import { DeploymentsList } from "./components/DeploymentsList";
import { ProjectDeploymentDetails } from "./components/ProjectDeploymentDetails";
import { DeploymentDetails } from "./components/DeploymentDetails";
import { AddDeployment } from "./components/AddDeployment";
import { ProjectLifecycleGraph } from "./components/ProjectLifecycleGraph";
import { Search, LayoutGrid, Network, Plus, FileText, ArrowLeft, Save } from "lucide-react";

type Section = "projects" | "deployments" | "logs" | "replays";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "graph">("grid");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedDeploymentId, setSelectedDeploymentId] = useState<string | null>(null);
  const [isAddingDeployment, setIsAddingDeployment] = useState(false);

  const handleNavigate = (s: Section) => {
    setActiveSection(s);
    setSelectedProjectId(null);
    setSelectedDeploymentId(null);
    setIsAddingDeployment(false);
  };

  return (
    <div className="flex h-full w-full bg-background font-['Inter',sans-serif] overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top bar */}
        <div className="flex-shrink-0 px-8 pt-7 pb-0">
          <p className="text-[13px] text-muted-foreground mb-1">Overview</p>
          
          {isAddingDeployment ? (
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-border">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsAddingDeployment(false)}
                  className="p-2 hover:bg-secondary rounded-xl text-muted-foreground hover:text-foreground transition-colors -ml-2"
                >
                  <ArrowLeft size={18} />
                </button>
                <h1 className="text-foreground m-0 font-serif text-[28px]">
                  New Deployment 1
                </h1>
              </div>
              <button 
                onClick={() => setIsAddingDeployment(false)}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#ebebeb] text-[#32302f] text-[16px] rounded-[16px] hover:bg-[#d4d4d4] transition-colors font-medium"
              >
                <Save size={18} />
                Save
              </button>
            </div>
          ) : selectedDeploymentId ? (
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-border">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setSelectedDeploymentId(null)}
                  className="p-2 hover:bg-secondary rounded-xl text-muted-foreground hover:text-foreground transition-colors -ml-2"
                >
                  <ArrowLeft size={18} />
                </button>
                <h1 className="text-foreground m-0 font-serif text-[28px]">
                  {selectedDeploymentId}
                </h1>
              </div>
            </div>
          ) : selectedProjectId ? (
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-border">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setSelectedProjectId(null)}
                  className="p-2 hover:bg-secondary rounded-xl text-muted-foreground hover:text-foreground transition-colors -ml-2"
                >
                  <ArrowLeft size={18} />
                </button>
                <h1 className="text-foreground m-0 font-serif text-[28px]">
                  my-portfolio Deployments
                </h1>
              </div>
              <button className="px-5 py-2.5 bg-secondary text-foreground text-[13px] rounded-2xl hover:bg-secondary/80 transition-colors font-medium">
                github/docker link?
              </button>
            </div>
          ) : (
            <>
              <h1 className="text-foreground mb-6">
                {activeSection === "projects" && "Projects"}
                {activeSection === "deployments" && "Deployments"}
                {activeSection === "replays" && "Project Replays"}
                {activeSection === "logs" && "Logs"}
              </h1>

              {/* Search + actions row */}
              {activeSection === "projects" && (
                <div className="flex items-center gap-3 mb-6">
                  {/* Search bar */}
                  <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-card border border-border rounded-2xl text-muted-foreground focus-within:border-[#3a7a5c]/50 transition-colors">
                    <Search size={15} className="flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="Search Projects"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 bg-transparent text-[14px] text-foreground placeholder:text-muted-foreground outline-none"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="text-muted-foreground hover:text-foreground text-[11px] transition-colors"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* View toggle */}
                  <div className="flex items-center bg-card border border-border rounded-2xl p-1 gap-0.5">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded-xl transition-colors ${
                        viewMode === "grid"
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      title="Grid view"
                    >
                      <LayoutGrid size={15} />
                    </button>
                    <button
                      onClick={() => setViewMode("graph")}
                      className={`p-2 rounded-xl transition-colors ${
                        viewMode === "graph"
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      title="Graph view"
                    >
                      <Network size={15} />
                    </button>
                  </div>

                  {/* Add project */}
                  <button className="flex items-center gap-2 px-5 py-3 bg-[#3a7a5c] hover:bg-[#4a8a6c] text-white rounded-2xl text-[13px] transition-colors">
                    <Plus size={15} />
                    Add Project
                  </button>
                </div>
              )}

              {(activeSection === "deployments" || activeSection === "replays") && (
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-card border border-border rounded-2xl text-muted-foreground focus-within:border-[#3a7a5c]/50 transition-colors">
                    <Search size={15} className="flex-shrink-0" />
                    <input
                      type="text"
                      placeholder={activeSection === "replays" ? "Search Replays" : "Search Deployments"}
                      className="flex-1 bg-transparent text-[14px] text-foreground placeholder:text-muted-foreground outline-none"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-5 py-3 bg-[#3a7a5c] hover:bg-[#4a8a6c] text-white rounded-2xl text-[13px] transition-colors">
                    <Plus size={15} />
                    New Deployment
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          {isAddingDeployment && (
            <AddDeployment onSave={() => setIsAddingDeployment(false)} />
          )}

          {activeSection === "projects" && !selectedProjectId && !isAddingDeployment && viewMode === "grid" && (
            <ProjectsSection searchQuery={searchQuery} viewMode={viewMode as "grid"} onProjectSelect={setSelectedProjectId} />
          )}

          {activeSection === "projects" && !selectedProjectId && !isAddingDeployment && viewMode === "graph" && (
            <ProjectLifecycleGraph />
          )}

          {activeSection === "projects" && selectedProjectId && !selectedDeploymentId && !isAddingDeployment && (
            <ProjectDeploymentDetails projectId={selectedProjectId} onDeploymentSelect={setSelectedDeploymentId} onNewDeployment={() => setIsAddingDeployment(true)} />
          )}

          {activeSection === "projects" && selectedProjectId && selectedDeploymentId && !isAddingDeployment && (
            <DeploymentDetails deploymentId={selectedDeploymentId} />
          )}

          {(activeSection === "deployments" || activeSection === "replays") && !selectedDeploymentId && (
            <DeploymentsList onDeploymentSelect={setSelectedDeploymentId} />
          )}

          {(activeSection === "deployments" || activeSection === "replays") && selectedDeploymentId && (
            <DeploymentDetails deploymentId={selectedDeploymentId} />
          )}

          {activeSection === "logs" && (
            <div className="border border-border rounded-2xl bg-card overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-secondary/20">
                <FileText size={14} className="text-muted-foreground" />
                <span className="text-[13px] text-muted-foreground">Runtime logs</span>
                <span className="ml-auto flex items-center gap-1.5 text-[11px] text-[#3a7a5c]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3a7a5c] animate-pulse" />
                  Live
                </span>
              </div>
              <div className="p-5 font-mono text-[12px] space-y-1.5">
                {[
                  { time: "14:02:31", level: "INFO", msg: "Container dpl_Tz9Kx1mQ started successfully" },
                  { time: "14:02:31", level: "INFO", msg: "Listening on port 3001" },
                  { time: "14:01:45", level: "INFO", msg: "Container dpl_Bv4Rn8wP started successfully" },
                  { time: "14:01:44", level: "INFO", msg: "Running health checks..." },
                  { time: "13:58:12", level: "WARN", msg: "Container dpl_Cq7Ls3jH build taking longer than expected" },
                  { time: "13:55:01", level: "INFO", msg: "Container dpl_Dw2Mt6kF started successfully" },
                  { time: "13:54:59", level: "INFO", msg: "Pulling image sandbox/frontend-v2:latest" },
                  { time: "12:30:00", level: "ERROR", msg: "Container dpl_Ex5Nu9oG exited with code 1" },
                  { time: "12:29:58", level: "ERROR", msg: "TokenExpiredError: jwt expired at /app/middleware/auth.js:42" },
                  { time: "12:29:55", level: "INFO", msg: "Container dpl_Ex5Nu9oG starting..." },
                ].map((log, i) => (
                  <div key={i} className="flex items-start gap-3 text-muted-foreground/80 hover:text-muted-foreground transition-colors">
                    <span className="text-muted-foreground/40 flex-shrink-0 w-[70px]">{log.time}</span>
                    <span
                      className={`flex-shrink-0 w-[40px] ${
                        log.level === "ERROR"
                          ? "text-destructive"
                          : log.level === "WARN"
                          ? "text-yellow-500"
                          : "text-[#3a7a5c]"
                      }`}
                    >
                      {log.level}
                    </span>
                    <span className="flex-1">{log.msg}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}