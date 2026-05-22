import React from 'react';
import { FileText, Beaker, Brain, Zap, Github, Settings } from 'lucide-react';

type TabType = 'files' | 'lab' | 'memory' | 'providers' | 'schedules' | 'github';

interface LeftRailProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  missionDockOpen: boolean;
  onMissionDockToggle: (open: boolean) => void;
}

export const LeftRail: React.FC<LeftRailProps> = ({ activeTab, onTabChange, missionDockOpen, onMissionDockToggle }) => {
  const tabs: Array<{ id: TabType; icon: any; label: string }> = [
    { id: 'files', icon: FileText, label: 'Files' },
    { id: 'lab', icon: Beaker, label: 'Lab' },
    { id: 'memory', icon: Brain, label: 'Memory' },
    { id: 'providers', icon: Zap, label: 'Providers' },
    { id: 'schedules', icon: Github, label: 'Schedules' },
    { id: 'github', icon: Github, label: 'GitHub' },
  ];

  return (
    <div className="ecos-rail">
      {tabs.map(({ id, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onTabChange(id)}
          className={`ecos-rail-icon ${activeTab === id ? 'active' : ''}`}
          title={id}
        >
          <Icon className="w-5 h-5" />
        </button>
      ))}
      <div className="flex-1" />
      <button
        onClick={() => onMissionDockToggle(!missionDockOpen)}
        className={`ecos-rail-icon ${missionDockOpen ? 'active' : ''}`}
        title="Mission Dock"
      >
        <Settings className="w-5 h-5" />
      </button>
    </div>
  );
};
