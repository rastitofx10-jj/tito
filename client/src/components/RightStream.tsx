import React, { useState } from 'react';
import { Send, Filter } from 'lucide-react';
import { ActivityEntry } from './EcosWorkspace';

interface RightStreamProps {
  activityLog: ActivityEntry[];
  onAddEntry: (entry: ActivityEntry) => void;
  onTriggerHITL: () => void;
}

export const RightStream: React.FC<RightStreamProps> = ({ activityLog, onAddEntry, onTriggerHITL }) => {
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<'all' | 'agent' | 'user' | 'system'>('all');

  const handleSend = () => {
    if (input.trim()) {
      onAddEntry({
        id: `entry-${Date.now()}`,
        type: 'user',
        timestamp: new Date(),
        content: input,
      });
      setInput('');
    }
  };

  const filteredLog = filter === 'all' ? activityLog : activityLog.filter((e) => e.type === filter);

  return (
    <div className="ecos-stream">
      {/* Timeline Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background">
        <h3 className="text-xs font-semibold text-foreground">Activity Timeline</h3>
        <button className="p-1 rounded hover:bg-muted transition-smooth">
          <Filter className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Timeline Entries */}
      <div className="ecos-stream-timeline">
        {filteredLog.map((entry) => (
          <div key={entry.id} className={`timeline-entry ${entry.type}`}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="text-xs font-semibold text-foreground capitalize">{entry.type}</div>
                <div className="text-xs text-muted-foreground mt-1">{entry.content}</div>
                {entry.metadata?.toolCall && (
                  <div className="memory-chip mt-2">⚡ {entry.metadata.toolCall}</div>
                )}
              </div>
              <div className="text-xs text-muted-foreground">{entry.timestamp.toLocaleTimeString()}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Command Input */}
      <div className="ecos-stream-input">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Enter mission..."
            className="flex-1 px-2 py-1 rounded text-xs bg-card border border-border text-foreground placeholder-muted-foreground focus-ring"
          />
          <button
            onClick={handleSend}
            className="px-2 py-1 rounded bg-blue text-background text-xs font-semibold hover:bg-blue/90 transition-smooth"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
