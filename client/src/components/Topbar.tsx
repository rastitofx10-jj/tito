import React, { useState } from 'react';
import { Settings, ChevronDown } from 'lucide-react';
import { PILWidget } from './PILWidget';

interface TopbarProps {
  provider: { name: string; trust: number };
  strategy: { name: string; successRate: number };
  autonomyLevel: 1 | 2 | 3 | 4 | 5;
  onAutonomyChange: (level: 1 | 2 | 3 | 4 | 5) => void;
}

const autonomyLabels = ['Suggest', 'Draft', 'Execute with HITL', 'Execute with Audit', 'Full Autonomy'];

export const Topbar: React.FC<TopbarProps> = ({ provider, strategy, autonomyLevel, onAutonomyChange }) => {
  const [pilOpen, setPilOpen] = useState(false);
  const trustColor = provider.trust > 0.8 ? 'text-green' : provider.trust > 0.6 ? 'text-amber' : 'text-red';

  const mockProviders = [
    { id: '1', name: 'Claude 3.5', trust: 0.92, domainWinRate: 0.88, latency: [120, 115, 118, 122, 119], status: 'online' as const },
    { id: '2', name: 'GPT-4', trust: 0.88, domainWinRate: 0.85, latency: [150, 145, 148, 152, 149], status: 'online' as const },
    { id: '3', name: 'Gemini 2.0', trust: 0.75, domainWinRate: 0.72, latency: [200, 195, 198, 202, 199], status: 'degraded' as const },
  ];

  const currentProvider = mockProviders[0];

  return (
    <>
      <div className="ecos-topbar">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-semibold text-foreground">ECOS Studio</h1>
        </div>

        <div className="flex items-center gap-6">
          {/* Active Model Pill */}
          <button
            onClick={() => setPilOpen(true)}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card hover:bg-card/80 cursor-pointer transition-smooth"
          >
            <div className={`w-2 h-2 rounded-full ${trustColor === 'text-green' ? 'bg-green' : trustColor === 'text-amber' ? 'bg-amber' : 'bg-red'}`} />
            <span className="text-xs font-medium text-foreground">{provider.name}</span>
            <span className={`text-xs font-semibold ${trustColor}`}>{Math.round(provider.trust * 100)}%</span>
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          </button>

          {/* Cognitive Confidence Indicator */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card hover:bg-card/80 cursor-pointer transition-smooth">
            <span className="text-xs font-medium text-foreground">{strategy.name}</span>
            <div className="w-16 h-1 rounded-full bg-muted">
              <div className="h-full rounded-full bg-blue" style={{ width: `${strategy.successRate * 100}%` }} />
            </div>
          </div>

          {/* Autonomy Dial */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card">
            <select
              value={autonomyLevel}
              onChange={(e) => onAutonomyChange(parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5)}
              className="text-xs font-medium bg-transparent text-foreground border-none outline-none cursor-pointer"
            >
              {autonomyLabels.map((label, i) => (
                <option key={i} value={i + 1}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Settings */}
          <button className="p-2 rounded hover:bg-muted transition-smooth">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* PIL Widget */}
      <PILWidget
        isOpen={pilOpen}
        onClose={() => setPilOpen(false)}
        currentProvider={currentProvider}
        onProviderChange={(p) => console.log('Provider changed:', p)}
        providers={mockProviders}
      />
    </>
  );
};
