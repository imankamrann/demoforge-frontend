import React, { useState } from 'react';
import { ChevronDown, ChevronRight, AlertCircle, Save } from 'lucide-react';

interface AddDeploymentProps {
  onSave?: () => void;
}

export function AddDeployment({ onSave }: AddDeploymentProps) {
  const [settingsOpen, setSettingsOpen] = useState(true);
  const [agentOpen, setAgentOpen] = useState(true);
  const [configOpen, setConfigOpen] = useState(true);

  // Form State
  const [envVars, setEnvVars] = useState([
    { key: 'API_KEY', value: 'sk_test_123...' },
    { key: 'NODE_ENV', value: 'production' }
  ]);
  const [agentGoal, setAgentGoal] = useState('');
  const [agentInit, setAgentInit] = useState('');
  const [configFile, setConfigFile] = useState('{\n  "version": "1.0",\n  "name": "my-portfolio",\n  "build": "npm run build"\n}');

  return (
    <div className="flex flex-col gap-10 mt-2 pb-12 pr-4">
      {/* Top Section */}
      <div className="flex justify-between items-start">
        <div className="flex gap-[45px] items-start">
          {/* Image Preview Placeholder */}
          <div className="w-[516px] h-[255px] shrink-0 rounded-[16px] border-2 border-border bg-secondary overflow-hidden relative opacity-50 flex items-center justify-center">
            <span className="text-muted-foreground">Preview pending build...</span>
          </div>

          {/* Info */}
          <div className="flex flex-col h-[255px] justify-start py-2">
            <h2 className="text-[20px] font-normal text-foreground m-0 leading-none mb-[42px]">Deployment 1</h2>
            <p className="text-[20px] text-muted-foreground leading-none m-0">localhost: 1000</p>
          </div>
        </div>
      </div>

      <div className="h-px bg-border w-full -mt-2 mb-2" />

      {/* Accordions */}
      <div className="flex flex-col gap-8 max-w-[1070px]">
        {/* Deployment Settings */}
        <div className="border border-border rounded-[16px] bg-secondary/30 overflow-hidden">
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="w-full flex items-center gap-[20px] px-5 py-6 hover:bg-secondary/40 transition-colors"
          >
            <AlertCircle size={20} className="text-destructive" />
            <span className="text-[20px] font-normal text-foreground">Deployment Settings</span>
            <div className="ml-auto">
              {settingsOpen ? <ChevronDown size={20} className="text-muted-foreground" /> : <ChevronRight size={20} className="text-muted-foreground" />}
            </div>
          </button>
          
          {settingsOpen && (
            <div className="px-5 pb-6 pt-2 border-t border-border/50">
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-[150px_1fr] gap-6 text-[14px] text-muted-foreground/80 font-medium px-2 mb-2 tracking-wide uppercase">
                  <span>ENV KEY</span>
                  <span>VALUE</span>
                </div>
                {envVars.map((env, i) => (
                  <div key={i} className="grid grid-cols-[150px_1fr] gap-6 items-center">
                    <input 
                      type="text" 
                      value={env.key} 
                      onChange={(e) => {
                        const newVars = [...envVars];
                        newVars[i].key = e.target.value;
                        setEnvVars(newVars);
                      }}
                      className="bg-background border border-border rounded-lg px-4 py-3 text-[16px] text-foreground focus:outline-none focus:border-[#3a7a5c]/50 transition-colors"
                      placeholder="KEY"
                    />
                    <input 
                      type="text" 
                      value={env.value} 
                      onChange={(e) => {
                        const newVars = [...envVars];
                        newVars[i].value = e.target.value;
                        setEnvVars(newVars);
                      }}
                      className="bg-background border border-border rounded-lg px-4 py-3 text-[16px] text-foreground focus:outline-none focus:border-[#3a7a5c]/50 transition-colors"
                      placeholder="Value"
                    />
                  </div>
                ))}
                <button 
                  onClick={() => setEnvVars([...envVars, { key: '', value: '' }])}
                  className="w-fit text-[14px] text-[#3a7a5c] hover:text-[#4a8a6c] transition-colors mt-2 ml-2 font-medium"
                >
                  + Add Environment Variable
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Agent Settings */}
        <div className="border border-border rounded-[16px] bg-secondary/30 overflow-hidden">
          <button
            onClick={() => setAgentOpen(!agentOpen)}
            className="w-full flex items-center gap-[20px] px-5 py-6 hover:bg-secondary/40 transition-colors"
          >
            <AlertCircle size={20} className="text-destructive" />
            <span className="text-[20px] font-normal text-foreground">Agent Settings</span>
            <div className="ml-auto">
              {agentOpen ? <ChevronDown size={20} className="text-muted-foreground" /> : <ChevronRight size={20} className="text-muted-foreground" />}
            </div>
          </button>
          
          {agentOpen && (
            <div className="px-[20px] pb-8 pt-6 border-t border-border/50 flex flex-col gap-6">
              <div className="flex items-start gap-8">
                <label className="text-[20px] text-foreground w-[60px] pt-2">Goal</label>
                <div className="w-px h-[40px] bg-border my-auto" />
                <textarea 
                  value={agentGoal}
                  onChange={(e) => setAgentGoal(e.target.value)}
                  placeholder="Eg. Build a react app..."
                  className="flex-1 bg-background border border-border rounded-xl px-4 py-3 text-[16px] text-foreground placeholder:text-muted-foreground min-h-[100px] resize-y focus:outline-none focus:border-[#3a7a5c]/50 transition-colors"
                />
              </div>
              
              <div className="flex items-start gap-8">
                <label className="text-[20px] text-foreground w-[60px] pt-2">Init</label>
                <div className="w-px h-[40px] bg-border my-auto" />
                <textarea 
                  value={agentInit}
                  onChange={(e) => setAgentInit(e.target.value)}
                  placeholder="Eg. npm install"
                  className="flex-1 bg-background border border-border rounded-xl px-4 py-3 text-[16px] text-foreground placeholder:text-muted-foreground min-h-[100px] resize-y focus:outline-none focus:border-[#3a7a5c]/50 transition-colors"
                />
              </div>
            </div>
          )}
        </div>

        {/* Configuration File */}
        <div className="border border-border rounded-[16px] bg-secondary/30 overflow-hidden">
          <button
            onClick={() => setConfigOpen(!configOpen)}
            className="w-full flex items-center gap-[20px] px-5 py-6 hover:bg-secondary/40 transition-colors"
          >
            <AlertCircle size={20} className="text-destructive" />
            <span className="text-[20px] font-normal text-foreground">Configuration File</span>
            <div className="ml-auto">
              {configOpen ? <ChevronDown size={20} className="text-muted-foreground" /> : <ChevronRight size={20} className="text-muted-foreground" />}
            </div>
          </button>
          
          {configOpen && (
            <div className="px-[20px] pb-6 pt-6 border-t border-border/50">
              <textarea 
                value={configFile}
                onChange={(e) => setConfigFile(e.target.value)}
                spellCheck={false}
                className="w-full bg-background border border-border rounded-xl px-5 py-4 text-[15px] font-mono text-foreground placeholder:text-muted-foreground min-h-[250px] resize-y focus:outline-none focus:border-[#3a7a5c]/50 transition-colors"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
