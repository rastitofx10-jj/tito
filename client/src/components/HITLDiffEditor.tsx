import React, { useEffect, useRef, useState } from 'react';
import { MonacoEditorComponent } from './MonacoEditor';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface HITLDiffEditorProps {
  isOpen: boolean;
  originalCode: string;
  proposedCode: string;
  fileName: string;
  trustScore: number;
  onAccept: () => void;
  onReject: () => void;
  onEdit: () => void;
}

export const HITLDiffEditor: React.FC<HITLDiffEditorProps> = ({
  isOpen,
  originalCode,
  proposedCode,
  fileName,
  trustScore,
  onAccept,
  onReject,
  onEdit,
}) => {
  const [selectedAction, setSelectedAction] = useState<'accept' | 'reject' | 'edit' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setSelectedAction('accept');
        onAccept();
      } else if (e.key === 'Escape' || e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        setSelectedAction('reject');
        onReject();
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        setSelectedAction('edit');
        onEdit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onAccept, onReject, onEdit]);

  if (!isOpen) return null;

  const getTrustColor = (score: number) => {
    if (score >= 0.8) return 'text-green';
    if (score >= 0.6) return 'text-amber';
    return 'text-red';
  };

  const getTrustLabel = (score: number) => {
    if (score >= 0.8) return 'High Trust';
    if (score >= 0.6) return 'Medium Trust';
    return 'Low Trust';
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-40 bg-black/50 flex flex-col"
    >
      {/* HITL Banner */}
      <div className="bg-amber/20 border-b-2 border-amber px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber" />
          <div>
            <h3 className="text-sm font-semibold text-amber">Human-In-The-Loop Approval Required</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Review the proposed changes to <span className="font-mono text-foreground">{fileName}</span>
            </p>
          </div>
        </div>
        <div className={`text-sm font-semibold ${getTrustColor(trustScore)}`}>
          {getTrustLabel(trustScore)} ({Math.round(trustScore * 100)}%)
        </div>
      </div>

      {/* Diff Editor */}
      <div className="flex-1 overflow-hidden">
        <MonacoEditorComponent
          isDiff={true}
          originalValue={originalCode}
          value={proposedCode}
          language="typescript"
          height="100%"
          readOnly={true}
        />
      </div>

      {/* Action Footer */}
      <div className="bg-card border-t border-border px-6 py-4 flex items-center justify-between">
        <div className="text-xs text-muted-foreground space-y-1">
          <div>
            <span className="font-semibold text-amber">[A]</span> Accept • 
            <span className="font-semibold text-red ml-2">[Esc/R]</span> Reject • 
            <span className="font-semibold text-blue ml-2">[E]</span> Edit
          </div>
          <div className="mt-2 text-xs">
            Press the highlighted key to execute the action immediately
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedAction('reject');
              onReject();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded transition-smooth ${
              selectedAction === 'reject'
                ? 'bg-red/20 border border-red text-red'
                : 'bg-muted/50 border border-border text-foreground hover:bg-muted'
            }`}
          >
            <XCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Reject</span>
          </button>

          <button
            onClick={() => {
              setSelectedAction('edit');
              onEdit();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded transition-smooth ${
              selectedAction === 'edit'
                ? 'bg-blue/20 border border-blue text-blue'
                : 'bg-muted/50 border border-border text-foreground hover:bg-muted'
            }`}
          >
            <span className="text-sm font-medium">Edit</span>
          </button>

          <button
            onClick={() => {
              setSelectedAction('accept');
              onAccept();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded transition-smooth ${
              selectedAction === 'accept'
                ? 'bg-green/20 border border-green text-green'
                : 'bg-green/10 border border-green text-green hover:bg-green/20'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Accept</span>
          </button>
        </div>
      </div>
    </div>
  );
};
