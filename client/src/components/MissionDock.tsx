import React from 'react';
import { Play, Pause, Trash2 } from 'lucide-react';
import { Mission } from './EcosWorkspace';

interface MissionDockProps {
  missions: Mission[];
  onMissionSelect: (id: string) => void;
}

export const MissionDock: React.FC<MissionDockProps> = ({ missions, onMissionSelect }) => {
  return (
    <div className="fixed bottom-0 left-14 right-96 bg-background border-t border-border p-3 max-h-32 overflow-y-auto">
      <h4 className="text-xs font-semibold text-foreground mb-2">Mission Control</h4>
      <div className="space-y-2">
        {missions.map((mission) => (
          <div key={mission.id} className="flex items-center gap-2 p-2 rounded border border-border bg-card hover:bg-card/80 transition-smooth">
            <div className="flex-1 cursor-pointer" onClick={() => onMissionSelect(mission.id)}>
              <div className="text-xs font-medium text-foreground">{mission.name}</div>
              {mission.progress !== undefined && (
                <div className="w-full h-1 rounded-full bg-muted mt-1">
                  <div className="h-full rounded-full bg-blue" style={{ width: `${mission.progress}%` }} />
                </div>
              )}
            </div>
            <div className={`text-xs font-semibold ${mission.status === 'running' ? 'text-blue' : mission.status === 'completed' ? 'text-green' : mission.status === 'failed' ? 'text-red' : 'text-amber'}`}>
              {mission.status}
            </div>
            <button className="p-1 rounded hover:bg-muted transition-smooth">
              {mission.status === 'running' ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
