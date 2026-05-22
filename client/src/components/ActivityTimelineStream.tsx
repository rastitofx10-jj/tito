import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Zap, CheckCircle, AlertCircle, Clock, Code } from 'lucide-react';
import { MonacoEditorComponent } from './MonacoEditor';

interface MemoryChip {
  id: string;
  label: string;
  distance: number;
  context: string;
}

interface ToolCall {
  id: string;
  name: string;
  args: Record<string, any>;
  result?: string;
  status: 'pending' | 'completed' | 'failed';
}

interface TimelineEntry {
  id: string;
  timestamp: Date;
  type: 'user' | 'agent' | 'system';
  title: string;
  description?: string;
  icon?: React.ReactNode;
  memoryChips?: MemoryChip[];
  toolCalls?: ToolCall[];
  originalCode?: string;
  modifiedCode?: string;
  status: 'pending' | 'completed' | 'failed';
}

interface ActivityTimelineStreamProps {
  entries?: TimelineEntry[];
  onRollback?: (entryId: string) => void;
}

export const ActivityTimelineStream: React.FC<ActivityTimelineStreamProps> = ({
  entries = [],
  onRollback,
}) => {
  const [expandedEntries, setExpandedEntries] = useState<Set<string>>(new Set());
  const [mockEntries, setMockEntries] = useState<TimelineEntry[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const defaultEntries: TimelineEntry[] = [
      {
        id: 'entry-1',
        timestamp: new Date(Date.now() - 300000),
        type: 'user',
        title: 'User',
        description: 'Review the authentication module for security issues',
        icon: <AlertCircle className="w-4 h-4" />,
        status: 'completed',
      },
      {
        id: 'entry-2',
        timestamp: new Date(Date.now() - 240000),
        type: 'agent',
        title: 'Agent',
        description: 'Starting analysis...',
        icon: <Zap className="w-4 h-4" />,
        memoryChips: [
          { id: 'mem-1', label: 'auth-patterns', distance: 0.92, context: 'Similar auth review from 2 weeks ago' },
          { id: 'mem-2', label: 'security-best-practices', distance: 0.87, context: 'OWASP guidelines and patterns' },
        ],
        status: 'completed',
      },
      {
        id: 'entry-3',
        timestamp: new Date(Date.now() - 180000),
        type: 'agent',
        title: 'Agent',
        description: 'Found potential SQL injection vulnerability in login handler',
        icon: <AlertCircle className="w-4 h-4" />,
        toolCalls: [
          {
            id: 'tool-1',
            name: 'analyze_code',
            args: { file: 'auth.ts', pattern: 'sql-injection' },
            result: 'Vulnerability confirmed in line 42',
            status: 'completed',
          },
        ],
        status: 'completed',
      },
      {
        id: 'entry-4',
        timestamp: new Date(Date.now() - 120000),
        type: 'agent',
        title: 'Agent',
        description: 'Proposing fix with parameterized queries',
        icon: <Code className="w-4 h-4" />,
        originalCode: `// Vulnerable code\nconst query = "SELECT * FROM users WHERE email = '" + email + "'";\ndb.query(query);`,
        modifiedCode: `// Fixed code\nconst query = "SELECT * FROM users WHERE email = ?";\ndb.query(query, [email]);`,
        status: 'pending',
      },
    ];

    setMockEntries(entries.length > 0 ? entries : defaultEntries);
  }, [entries]);

  const toggleExpanded = (entryId: string) => {
    const newExpanded = new Set(expandedEntries);
    if (newExpanded.has(entryId)) {
      newExpanded.delete(entryId);
    } else {
      newExpanded.add(entryId);
    }
    setExpandedEntries(newExpanded);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green';
      case 'pending':
        return 'text-amber';
      case 'failed':
        return 'text-red';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto bg-background space-y-2 p-3"
    >
      {mockEntries.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground text-xs">
          No activity yet. Start a mission to see agent interactions.
        </div>
      ) : (
        mockEntries.map((entry, index) => {
          const isExpanded = expandedEntries.has(entry.id);
          const hasDetails =
            entry.memoryChips ||
            entry.toolCalls ||
            entry.originalCode ||
            entry.modifiedCode;

          return (
            <div
              key={entry.id}
              className="border border-border rounded-lg bg-card overflow-hidden hover:border-accent/50 transition-smooth"
            >
              {/* Header */}
              <button
                onClick={() => hasDetails && toggleExpanded(entry.id)}
                className={`w-full flex items-start gap-3 p-3 text-left transition-smooth ${
                  hasDetails ? 'cursor-pointer hover:bg-muted/30' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="flex flex-col items-center gap-2 mt-0.5">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(entry.status)}`} />
                  {index < mockEntries.length - 1 && (
                    <div className="w-0.5 h-6 bg-border" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-foreground">
                      {entry.type === 'user' ? '👤' : '🤖'} {entry.title}
                    </span>
                    <span className={`text-xs font-mono ${getStatusColor(entry.status)}`}>
                      {getStatusIcon(entry.status)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {entry.description}
                  </p>
                  <div className="text-xs text-muted-foreground/60 mt-1">
                    {formatTime(entry.timestamp)}
                  </div>
                </div>

                {/* Expand indicator */}
                {hasDetails && (
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {/* Expanded Content */}
              {isExpanded && hasDetails && (
                <div className="border-t border-border px-3 py-2 bg-muted/10 space-y-3">
                  {/* Memory Chips */}
                  {entry.memoryChips && entry.memoryChips.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-foreground mb-2">
                        Memory Recalls
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {entry.memoryChips.map((chip) => (
                          <div
                            key={chip.id}
                            className="px-2 py-1 rounded bg-blue/10 border border-blue/30 text-xs"
                          >
                            <div className="font-medium text-blue">{chip.label}</div>
                            <div className="text-muted-foreground text-xs mt-0.5">
                              {chip.context}
                            </div>
                            <div className="text-muted-foreground/60 text-xs mt-1">
                              Distance: {(chip.distance * 100).toFixed(0)}%
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tool Calls */}
                  {entry.toolCalls && entry.toolCalls.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-foreground mb-2">
                        Tool Calls
                      </div>
                      <div className="space-y-2">
                        {entry.toolCalls.map((tool) => (
                          <div
                            key={tool.id}
                            className="p-2 rounded bg-muted/30 border border-border text-xs"
                          >
                            <div className="font-mono font-semibold text-amber">
                              {tool.name}
                            </div>
                            {Object.keys(tool.args).length > 0 && (
                              <div className="text-muted-foreground mt-1 text-xs">
                                Args: {JSON.stringify(tool.args)}
                              </div>
                            )}
                            {tool.result && (
                              <div className="text-green mt-1 text-xs">
                                Result: {tool.result}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Code Diff */}
                  {entry.originalCode && entry.modifiedCode && (
                    <div>
                      <div className="text-xs font-semibold text-foreground mb-2">
                        Code Changes
                      </div>
                      <div className="h-32 rounded border border-border overflow-hidden">
                        <MonacoEditorComponent
                          isDiff={true}
                          originalValue={entry.originalCode}
                          value={entry.modifiedCode}
                          language="typescript"
                          height="100%"
                          readOnly={true}
                        />
                      </div>
                      {entry.status === 'pending' && (
                        <button
                          onClick={() => onRollback?.(entry.id)}
                          className="mt-2 w-full px-3 py-1 rounded bg-red/10 border border-red/30 text-red text-xs font-medium hover:bg-red/20 transition-smooth"
                        >
                          Rollback
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};
