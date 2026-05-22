import React, { useState } from 'react';
import { FileCode, Eye, Terminal, Grid3x3 } from 'lucide-react';
import { MonacoEditorComponent } from './MonacoEditor';
import { CanvasVisualization } from './CanvasVisualization';

interface CentralZoneProps {
  mode: 'editor' | 'preview' | 'terminal' | 'canvas';
  onModeChange: (mode: 'editor' | 'preview' | 'terminal' | 'canvas') => void;
  hitlBanner: React.ReactNode | null;
  onTriggerHITL: () => void;
}

export const CentralZone: React.FC<CentralZoneProps> = ({ mode, onModeChange, hitlBanner, onTriggerHITL }) => {
  const [editorValue, setEditorValue] = useState(`// ECOS Studio Workspace
// Welcome to the Monaco Editor

const workspace = {
  agent: 'Claude 3.5',
  trust: 0.92,
  autonomy: 'Execute with HITL',
  status: 'ready',
};

// Start by entering a mission in the Activity Timeline
// The agent will respond with code changes here
`);
  const [isDiffMode, setIsDiffMode] = useState(false);
  const [originalValue, setOriginalValue] = useState(`// ECOS Studio Workspace
// Previous version

const workspace = {
  agent: 'Claude 3.5',
  trust: 0.85,
  autonomy: 'Draft',
  status: 'initializing',
};
`);

  const modes = [
    { id: 'editor', icon: FileCode, label: 'Editor', shortcut: '⌘1' },
    { id: 'preview', icon: Eye, label: 'Preview', shortcut: '⌘2' },
    { id: 'terminal', icon: Terminal, label: 'Terminal', shortcut: '⌘3' },
    { id: 'canvas', icon: Grid3x3, label: 'Canvas', shortcut: '⌘4' },
  ];

  return (
    <div className="ecos-center">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-background">
        {modes.map(({ id, icon: Icon, label, shortcut }) => (
          <button
            key={id}
            onClick={() => onModeChange(id as any)}
            className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-smooth ${
              mode === id ? 'bg-accent text-background' : 'hover:bg-muted text-foreground'
            }`}
            title={shortcut}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {hitlBanner}

      <div className="flex-1 overflow-hidden bg-background">
        {mode === 'editor' && (
          <div className="w-full h-full flex flex-col">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-background">
              <button
                onClick={() => setIsDiffMode(!isDiffMode)}
                className={`px-2 py-1 rounded text-xs transition-smooth ${
                  isDiffMode ? 'bg-accent text-background' : 'hover:bg-muted text-foreground'
                }`}
              >
                {isDiffMode ? 'Diff View' : 'Edit View'}
              </button>
              <button
                onClick={onTriggerHITL}
                className="px-2 py-1 rounded bg-amber text-background text-xs font-semibold hover:bg-amber/90 transition-smooth ml-auto"
              >
                Trigger HITL Demo
              </button>
            </div>
            <MonacoEditorComponent
              value={editorValue}
              onChange={setEditorValue}
              language="typescript"
              isDiff={isDiffMode}
              originalValue={originalValue}
              height="100%"
            />
          </div>
        )}
        {mode === 'preview' && (
          <div className="w-full h-full rounded border border-border bg-card p-4 flex items-center justify-center">
            <div className="text-muted-foreground">Live Preview (iframe)</div>
          </div>
        )}
        {mode === 'terminal' && (
          <div className="w-full h-full rounded border border-border bg-card p-4 font-mono text-sm text-green">
            <div>$ npm run dev</div>
            <div className="text-muted-foreground">{'>'}Server running on port 3000</div>
          </div>
        )}
        {mode === 'canvas' && (
          <CanvasVisualization />
        )}
      </div>
    </div>
  );
};
