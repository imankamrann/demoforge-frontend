import { Search, FolderOpen, Server, FileText, Settings, User, ChevronDown, Play, ChevronRight } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: "projects", label: "Projects", icon: FolderOpen },
  // { id: "deployments", label: "Deployments", icon: Server },
  { id: "replays", label: "Project Replays", icon: Play },
  { id: "logs", label: "Logs", icon: FileText },
];

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <aside className="w-[240px] min-w-[240px] h-screen flex flex-col bg-[#161616] border-r border-border font-['Inter',sans-serif]">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#3a7a5c] flex items-center justify-center">
            <span className="font-['DM_Serif_Display',serif] text-[18px] text-white leading-none">W</span>
          </div>
          <div>
            <p className="text-[13px] text-foreground leading-tight">Sandbox</p>
            <p className="text-[11px] text-muted-foreground leading-tight">Deploy Platform</p>
          </div>
        </div>
      </div>

     
      {/* Nav items */}
      <nav className="flex-1 px-3 py-2 flex flex-col gap-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeSection;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] text-left w-full transition-colors ${
                isActive
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              <Icon size={14} />
              {item.label}
              {item.id === "deployments" && (
                <span className="ml-auto text-[10px] bg-[#3a7a5c]/20 text-[#3a7a5c] px-1.5 py-0.5 rounded-full">4</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-3 border-t border-border flex flex-col gap-0.5">
        <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-[12px] text-muted-foreground hover:text-foreground hover:bg-secondary/50 w-full transition-colors">
          <Settings size={13} />
          Settings
        </button>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] text-muted-foreground hover:text-foreground hover:bg-secondary/50 w-full transition-colors">
          <div className="w-5 h-5 rounded-full bg-[#2e2e2e] border border-border flex items-center justify-center">
            <User size={11} />
          </div>
          <span className="flex-1 text-left">developer</span>
          <ChevronDown size={11} />
        </button>
      </div>
    </aside>
  );
}
