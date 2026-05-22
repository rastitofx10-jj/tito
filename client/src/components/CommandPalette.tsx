import React, { useState, useEffect, useRef } from 'react';
import { Search, Zap, Brain, Settings, FileText, Play, Pause } from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  category: 'navigation' | 'control' | 'model' | 'memory' | 'system';
  action: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onCommand: (id: string) => void;
  providers?: Array<{ id: string; name: string; trust: number }>;
  missions?: Array<{ id: string; name: string; status: string }>;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onCommand,
  providers = [],
  missions = [],
}) => {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = [
    {
      id: 'switch-model',
      label: 'Switch Model Provider',
      description: 'Change the active LLM provider',
      icon: <Zap className="w-4 h-4" />,
      category: 'model',
      action: () => {
        onCommand('switch-model');
        onClose();
      },
      shortcut: '⌘M',
    },
    {
      id: 'recall-memory',
      label: 'Recall Memory',
      description: 'Search and recall from agent memory',
      icon: <Brain className="w-4 h-4" />,
      category: 'memory',
      action: () => {
        onCommand('recall-memory');
        onClose();
      },
      shortcut: '⌘Shift+M',
    },
    {
      id: 'open-file',
      label: 'Open File',
      description: 'Open a file in the editor',
      icon: <FileText className="w-4 h-4" />,
      category: 'navigation',
      action: () => {
        onCommand('open-file');
        onClose();
      },
      shortcut: '⌘O',
    },
    {
      id: 'approve-hitl',
      label: 'Approve HITL Action',
      description: 'Approve pending human-in-the-loop action',
      icon: <Play className="w-4 h-4" />,
      category: 'control',
      action: () => {
        onCommand('approve-hitl');
        onClose();
      },
      shortcut: 'G',
    },
    {
      id: 'reject-hitl',
      label: 'Reject HITL Action',
      description: 'Reject pending human-in-the-loop action',
      icon: <Pause className="w-4 h-4" />,
      category: 'control',
      action: () => {
        onCommand('reject-hitl');
        onClose();
      },
      shortcut: 'X',
    },
    {
      id: 'schedule-mission',
      label: 'Schedule Mission',
      description: 'Create or modify a scheduled mission',
      icon: <Settings className="w-4 h-4" />,
      category: 'system',
      action: () => {
        onCommand('schedule-mission');
        onClose();
      },
      shortcut: '⌘Shift+S',
    },
    {
      id: 'canvas-mode',
      label: 'Spatial Canvas Mode',
      description: 'Enter the spatial architecture canvas',
      icon: <FileText className="w-4 h-4" />,
      category: 'navigation',
      action: () => {
        onCommand('canvas-mode');
        onClose();
      },
      shortcut: '⌘4',
    },
    {
      id: 'settings',
      label: 'Settings',
      description: 'Open workspace settings',
      icon: <Settings className="w-4 h-4" />,
      category: 'system',
      action: () => {
        onCommand('settings');
        onClose();
      },
      shortcut: '⌘,',
    },
  ];

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(search.toLowerCase()) ||
      cmd.description.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setSearch('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            filteredCommands[selectedIndex].action();
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  // Global ⌘K handler
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle command palette (would need parent state management)
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="command-palette" onClick={onClose}>
      <div className="command-palette-content" onClick={(e) => e.stopPropagation()}>
        {/* Search Input */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search commands..."
            className="flex-1 bg-transparent text-foreground placeholder-muted-foreground outline-none text-sm"
          />
          <div className="text-xs text-muted-foreground">ESC to close</div>
        </div>

        {/* Command List */}
        <div className="max-h-96 overflow-y-auto">
          {filteredCommands.length === 0 ? (
            <div className="px-4 py-8 text-center text-muted-foreground text-sm">
              No commands found
            </div>
          ) : (
            filteredCommands.map((cmd, index) => (
              <button
                key={cmd.id}
                onClick={() => cmd.action()}
                className={`w-full flex items-center gap-3 px-4 py-2 text-left transition-smooth ${
                  index === selectedIndex ? 'bg-accent/20 border-l-2 border-l-accent' : 'hover:bg-muted/50'
                }`}
              >
                <div className="text-muted-foreground">{cmd.icon}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">{cmd.label}</div>
                  <div className="text-xs text-muted-foreground">{cmd.description}</div>
                </div>
                {cmd.shortcut && (
                  <div className="text-xs text-muted-foreground font-mono">{cmd.shortcut}</div>
                )}
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground bg-card">
          <div className="flex items-center justify-between">
            <span>↑↓ Navigate • Enter Select</span>
            <span>{filteredCommands.length} commands</span>
          </div>
        </div>
      </div>
    </div>
  );
};
