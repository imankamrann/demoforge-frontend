import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Video, RotateCcw, Trash2 } from 'lucide-react';

interface DeploymentDetailsProps {
  deploymentId: string;
}

export function DeploymentDetails({ deploymentId }: DeploymentDetailsProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [logsOpen, setLogsOpen] = useState(true);

  // Mock Data
  const envVars = [
    { key: "DATABASE_URL", value: "postgresql://postgres:pass@db.example.com/main" },
    { key: "API_KEY", value: "sk_live_51M..." },
    { key: "NODE_ENV", value: "production" },
    { key: "PORT", value: "3001" },
  ];

  const logs = [
    { time: "12:31:02.336", msg: "Deploying outputs..." },
    { time: "12:31:02.336", msg: "Deployment completed" },
    { time: "12:31:02.336", msg: "Created build cache: 13s" },
    { time: "12:31:02.336", msg: "Uploading build cache [184.80 MB]" },
    { time: "12:31:02.336", msg: "Finished processing build outputs" },
  ];

  return (
    <div className="flex flex-col gap-10 mt-2 pb-12 pr-4">
      {/* Top Section */}
      <div className="flex gap-[45px] items-start">
        {/* Image Preview */}
        <div className="w-[516px] h-[255px] shrink-0 rounded-[16px] border-2 border-border bg-secondary overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1720962158813-29b66b8e23e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHAlMjBkYXNoYm9hcmQlMjBkYXJrJTIwVUl8ZW58MXx8fHwxNzczNDg1MDI0fDA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Deployment Preview"
            className="w-full h-full object-cover opacity-80" 
          />
        </div>

        {/* Info & Actions */}
        <div className="flex flex-col h-[255px] justify-between py-2">
          <div>
            <h2 className="text-[20px] font-normal text-foreground m-0 leading-none mb-[42px]">{deploymentId}</h2>
            <a href="http://localhost:1000" target="_blank" rel="noreferrer" className="text-[20px] text-foreground hover:text-[#3a7a5c] transition-colors leading-none block">
              localhost:1000
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mt-auto">
            <span className="text-muted-foreground text-[14px] mr-2">Logs (31)</span>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3a7a5c]/10 text-[#3a7a5c] hover:bg-[#3a7a5c]/20 transition-colors text-[14px] font-medium border border-[#3a7a5c]/20">
              <Video size={16} /> Capture
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-foreground hover:bg-secondary/80 transition-colors text-[14px] font-medium">
              <RotateCcw size={16} /> Reset
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-foreground hover:bg-secondary/80 transition-colors text-[14px] font-medium">
              <Trash2 size={16} /> Destroy
            </button>
          </div>
        </div>
      </div>

      <div className="h-px bg-border w-full -mt-2 mb-2" />

      {/* Accordions */}
      <div className="flex flex-col gap-6">
        {/* Deployment Settings */}
        <div className="border border-border rounded-[16px] bg-[#242424] overflow-hidden">
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="w-full flex items-center gap-[20px] px-5 py-6 hover:bg-secondary/20 transition-colors"
          >
            {settingsOpen ? <ChevronDown size={20} className="text-muted-foreground" /> : <ChevronRight size={20} className="text-muted-foreground" />}
            <span className="text-[20px] font-normal text-foreground">Deployment Settings</span>
          </button>
          {settingsOpen && (
            <div className="px-[60px] pb-8 pt-2 border-t border-border/50">
              <div className="flex flex-col gap-[14px]">
                {envVars.map((env, i) => (
                  <div key={i} className="flex items-center gap-[30px] text-[20px]">
                    <span className="text-[#8f8d8d] w-[100px]">{env.key}</span>
                    <span className="text-foreground">{env.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Agent Logs */}
        <div className="border border-border rounded-[16px] bg-[#242424] overflow-hidden">
          <button
            onClick={() => setLogsOpen(!logsOpen)}
            className="w-full flex items-center gap-[20px] px-5 py-6 hover:bg-secondary/20 transition-colors"
          >
            {logsOpen ? <ChevronDown size={20} className="text-muted-foreground" /> : <ChevronRight size={20} className="text-muted-foreground" />}
            <span className="text-[20px] font-normal text-foreground">Agent Logs</span>
          </button>
          {logsOpen && (
            <div className="px-[60px] pb-8 pt-2 border-t border-border/50">
              <div className="flex flex-col gap-[16px] text-[20px]">
                {logs.map((log, i) => (
                  <div key={i} className="flex items-center gap-[30px]">
                    <span className="text-[#8f8d8d] w-[140px]">{log.time}</span>
                    <span className="text-foreground">{log.msg}</span>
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
