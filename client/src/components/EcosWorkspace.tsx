import React, { useState, useEffect } from 'react';
import { FileText, Beaker, Brain, Zap, Github, Settings, Play, Pause, Square } from 'lucide-react';
import { Topbar } from './Topbar';
import { LeftRail } from './LeftRail';
import { CentralZone } from './CentralZone';
import { RightStream } from './RightStream';
import { HITLBanner } from './HITLBanner';
import { MissionDock } from './MissionDock';
import { CommandPalette } from './CommandPalette';

export interface Mission {
  id: string;
  name: string;
  status: 'running' | 'scheduled' | 'completed' | 'failed';
  progress?: number;
  lastRun?: Date;
}

export interface ActivityEntry {
  id: string;
  type: 'user' | 'agent' | 'system' | 'error' | 'memory' | 'hitl';
  timestamp: Date;
  content: string;
  metadata?: {
    toolCall?: string;
    diff?: string;
    rollbackId?: string;
    memoryType?: string;
    trustScore?: number;
  };
}

export interface HITLApproval {
  id: string;
  plan: string[];
  steps: Array<{ action: string; target: string; diff?: string }>;
  trustScore: number;
  onApprove: () => void;
  onEdit: () => void;
  onReject: () => void;
}

export const EcosWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'files' | 'lab' | 'memory' | 'providers' | 'schedules' | 'github'>('files');
  const [editorMode, setEditorMode] = useState<'editor' | 'preview' | 'terminal' | 'canvas'>('editor');
  const [missions, setMissions] = useState<Mission[]>([
    { id: '1', name: 'Code Review', status: 'running', progress: 65 },
    { id: '2', name: 'Test Generation', status: 'scheduled' },
  ]);
  const [activityLog, setActivityLog] = useState<ActivityEntry[]>([
    {
      id: '1',
      type: 'user',
      timestamp: new Date(),
      content: 'Review the authentication module for security issues',
    },
    {
      id: '2',
      type: 'agent',
      timestamp: new Date(Date.now() - 5000),
      content: 'Starting analysis...',
      metadata: { toolCall: 'analyze_code' },
    },
  ]);
  const [hitlApproval, setHitlApproval] = useState<HITLApproval | null>(null);
  const [autonomyLevel, setAutonomyLevel] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [missionDockOpen, setMissionDockOpen] = useState(false);
  const [currentProvider, setCurrentProvider] = useState({ name: 'Claude 3.5', trust: 0.92 });
  const [strategy, setStrategy] = useState({ name: 'Systematic', successRate: 0.87 });
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Global ⌘K handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen]);

  // Simulate HITL trigger
  const triggerHITL = () => {
    setHitlApproval({
      id: 'hitl-1',
      plan: [
        'Analyze authentication module',
        'Check for SQL injection vulnerabilities',
        'Review session token handling',
        'Generate security report',
      ],
      steps: [
        { action: 'read_file', target: 'src/auth.ts', diff: '+const secure = true;' },
        { action: 'run_test', target: 'tests/auth.test.ts' },
      ],
      trustScore: 0.92,
      onApprove: () => {
        setActivityLog([...activityLog, { id: `log-${Date.now()}`, type: 'system', timestamp: new Date(), content: 'HITL approved. Proceeding with plan.' }]);
        setHitlApproval(null);
      },
      onEdit: () => {
        setActivityLog([...activityLog, { id: `log-${Date.now()}`, type: 'system', timestamp: new Date(), content: 'Plan edit requested.' }]);
      },
      onReject: () => {
        setActivityLog([...activityLog, { id: `log-${Date.now()}`, type: 'system', timestamp: new Date(), content: 'Plan rejected. Operator taking manual control.' }]);
        setHitlApproval(null);
      },
    });
  };

  const handleCommand = (commandId: string) => {
    switch (commandId) {
      case 'switch-model':
        setActivityLog([...activityLog, { id: `log-${Date.now()}`, type: 'system', timestamp: new Date(), content: 'Model provider switch initiated' }]);
        break;
      case 'recall-memory':
        setActivityLog([...activityLog, { id: `log-${Date.now()}`, type: 'memory', timestamp: new Date(), content: 'Recalling from memory...', metadata: { memoryType: 'semantic' } }]);
        break;
      case 'approve-hitl':
        hitlApproval?.onApprove();
        break;
      case 'reject-hitl':
        hitlApproval?.onReject();
        break;
      case 'canvas-mode':
        setEditorMode('canvas');
        break;
      default:
        console.log('Command:', commandId);
    }
  };

  return (
    <div className="ecos-workspace">
      <Topbar
        provider={currentProvider}
        strategy={strategy}
        autonomyLevel={autonomyLevel}
        onAutonomyChange={setAutonomyLevel}
      />

      <div className="ecos-main">
        <LeftRail
          activeTab={activeTab}
          onTabChange={setActiveTab}
          missionDockOpen={missionDockOpen}
          onMissionDockToggle={setMissionDockOpen}
        />

        <CentralZone
          mode={editorMode}
          onModeChange={setEditorMode}
          hitlBanner={hitlApproval ? <HITLBanner approval={hitlApproval} /> : null}
          onTriggerHITL={triggerHITL}
        />

        <RightStream
          activityLog={activityLog}
          onAddEntry={(entry) => setActivityLog([entry, ...activityLog])}
          onTriggerHITL={triggerHITL}
        />
      </div>

      {missionDockOpen && (
        <MissionDock missions={missions} onMissionSelect={(id) => console.log('Selected mission:', id)} />
      )}

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onCommand={handleCommand}
        providers={[
          { id: '1', name: 'Claude 3.5', trust: 0.92 },
          { id: '2', name: 'GPT-4', trust: 0.88 },
        ]}
        missions={missions}
      />
    </div>
  );
};
