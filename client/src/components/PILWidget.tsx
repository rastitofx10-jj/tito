import React, { useState } from 'react';
import { X, TrendingUp } from 'lucide-react';

interface Provider {
  id: string;
  name: string;
  trust: number;
  domainWinRate: number;
  latency: number[];
  status: 'online' | 'offline' | 'degraded';
}

interface PILWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  currentProvider: Provider;
  onProviderChange: (provider: Provider) => void;
  providers: Provider[];
}

export const PILWidget: React.FC<PILWidgetProps> = ({
  isOpen,
  onClose,
  currentProvider,
  onProviderChange,
  providers,
}) => {
  if (!isOpen) return null;

  const getTrustColor = (trust: number) => {
    if (trust > 0.8) return 'bg-green';
    if (trust > 0.6) return 'bg-amber';
    return 'bg-red';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'text-green';
      case 'degraded':
        return 'text-amber';
      case 'offline':
        return 'text-red';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-12" onClick={onClose}>
      <div className="modal-content w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">Platform Intelligence Layer (PIL)</h3>
          <button onClick={onClose} className="p-1 rounded hover:bg-muted transition-smooth">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
          {/* Current Provider Highlight */}
          <div className="p-3 rounded border-2 border-accent bg-accent/5">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold text-foreground">{currentProvider.name}</div>
              <div className={`text-xs font-semibold ${getStatusColor(currentProvider.status)}`}>
                {currentProvider.status.toUpperCase()}
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Bayesian Trust Score</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${getTrustColor(currentProvider.trust)}`}
                      style={{ width: `${currentProvider.trust * 100}%` }}
                    />
                  </div>
                  <span className="text-foreground font-semibold">{Math.round(currentProvider.trust * 100)}%</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Domain Win Rate</span>
                <span className="text-green font-semibold">{Math.round(currentProvider.domainWinRate * 100)}%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Latency (avg)</span>
                <span className="text-foreground font-mono">{Math.round(currentProvider.latency[currentProvider.latency.length - 1])}ms</span>
              </div>
              <div className="pt-2">
                <div className="text-xs text-muted-foreground mb-1">Latency Sparkline</div>
                <div className="flex items-end gap-1 h-8">
                  {currentProvider.latency.map((lat, i) => {
                    const maxLat = Math.max(...currentProvider.latency);
                    const height = (lat / maxLat) * 100;
                    return (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-blue/60 hover:bg-blue transition-smooth"
                        style={{ height: `${height}%`, minHeight: '2px' }}
                        title={`${lat}ms`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Provider Roster */}
          <div>
            <h4 className="text-xs font-semibold text-foreground mb-2">Available Providers</h4>
            <div className="space-y-2">
              {providers.map((provider) => (
                <button
                  key={provider.id}
                  onClick={() => {
                    onProviderChange(provider);
                    onClose();
                  }}
                  className={`w-full p-3 rounded border transition-smooth text-left ${
                    provider.id === currentProvider.id
                      ? 'border-accent bg-accent/10'
                      : 'border-border bg-card hover:bg-card/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium text-foreground">{provider.name}</div>
                    <div className={`text-xs font-semibold ${getStatusColor(provider.status)}`}>
                      {provider.status.toUpperCase()}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Trust:</span>
                      <div className="w-16 h-1 rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full ${getTrustColor(provider.trust)}`}
                          style={{ width: `${provider.trust * 100}%` }}
                        />
                      </div>
                      <span className="text-foreground font-semibold">{Math.round(provider.trust * 100)}%</span>
                    </div>
                    <span className="text-muted-foreground">{Math.round(provider.latency[provider.latency.length - 1])}ms</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
