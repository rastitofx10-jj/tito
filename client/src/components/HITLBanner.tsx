import React from 'react';
import { AlertCircle } from 'lucide-react';
import { HITLApproval } from './EcosWorkspace';

interface HITLBannerProps {
  approval: HITLApproval;
}

export const HITLBanner: React.FC<HITLBannerProps> = ({ approval }) => {
  return (
    <div className="hitl-banner amber-state">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-amber mb-2">Human Approval Required</h4>
          <div className="space-y-1 mb-3">
            {approval.plan.map((step, i) => (
              <div key={i} className="text-xs text-foreground">
                {i + 1}. {step}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-muted-foreground">Bayesian Trust Score:</span>
            <div className="pill pill-trust">{Math.round(approval.trustScore * 100)}%</div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={approval.onApprove}
              className="px-3 py-1 rounded bg-green text-background text-xs font-semibold hover:bg-green/90 transition-smooth"
            >
              [G] Proceed
            </button>
            <button
              onClick={approval.onEdit}
              className="px-3 py-1 rounded bg-blue text-background text-xs font-semibold hover:bg-blue/90 transition-smooth"
            >
              [E] Edit Plan
            </button>
            <button
              onClick={approval.onReject}
              className="px-3 py-1 rounded bg-red text-background text-xs font-semibold hover:bg-red/90 transition-smooth"
            >
              [X] Handle Myself
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
