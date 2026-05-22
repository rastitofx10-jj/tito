import React, { useState } from 'react';
import { ChevronDown, RotateCcw, Check, AlertCircle } from 'lucide-react';
import { MonacoEditorComponent } from './MonacoEditor';

interface ActionReceiptProps {
  id: string;
  action: string;
  target: string;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
  originalContent?: string;
  newContent?: string;
  diff?: string;
  rollbackId?: string;
  onRollback?: () => void;
}

export const ActionReceipt: React.FC<ActionReceiptProps> = ({
  id,
  action,
  target,
  timestamp,
  status,
  originalContent = '',
  newContent = '',
  diff = '',
  rollbackId,
  onRollback,
}) => {
  const [expanded, setExpanded] = useState(false);

  const statusIcon = {
    pending: <AlertCircle className="w-4 h-4 text-amber" />,
    completed: <Check className="w-4 h-4 text-green" />,
    failed: <AlertCircle className="w-4 h-4 text-red" />,
  }[status];

  const statusColor = {
    pending: 'text-amber',
    completed: 'text-green',
    failed: 'text-red',
  }[status];

  return (
    <div className="timeline-entry">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-start justify-between gap-2 hover:opacity-80 transition-smooth"
      >
        <div className="flex items-start gap-2 flex-1">
          {statusIcon}
          <div className="flex-1 text-left">
            <div className="text-xs font-semibold text-foreground capitalize">{action}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{target}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold ${statusColor}`}>{status}</span>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {expanded && (
        <div className="mt-3 space-y-3 pt-3 border-t border-border">
          {/* Diff View */}
          {(originalContent || newContent) && (
            <div>
              <div className="text-xs font-semibold text-foreground mb-2">Code Diff</div>
              <div className="rounded border border-border overflow-hidden" style={{ height: '200px' }}>
                <MonacoEditorComponent
                  value={newContent}
                  originalValue={originalContent}
                  language="typescript"
                  isDiff={true}
                  readOnly={true}
                  height="100%"
                />
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{timestamp.toLocaleTimeString()}</span>
            {rollbackId && (
              <button
                onClick={onRollback}
                className="flex items-center gap-1 px-2 py-1 rounded bg-red/10 border border-red/20 text-red hover:bg-red/20 transition-smooth"
              >
                <RotateCcw className="w-3 h-3" />
                Rollback
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
