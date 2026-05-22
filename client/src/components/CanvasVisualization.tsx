import React, { useRef, useEffect } from 'react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  type: 'task' | 'subtask' | 'resource';
  status: 'pending' | 'running' | 'completed' | 'failed';
}

interface Edge {
  from: string;
  to: string;
}

interface CanvasVisualizationProps {
  nodes?: Node[];
  edges?: Edge[];
}

export const CanvasVisualization: React.FC<CanvasVisualizationProps> = ({
  nodes = [
    { id: '1', label: 'Analyze Code', x: 100, y: 100, type: 'task', status: 'running' },
    { id: '2', label: 'Check Security', x: 300, y: 100, type: 'subtask', status: 'pending' },
    { id: '3', label: 'Generate Report', x: 500, y: 100, type: 'subtask', status: 'pending' },
    { id: '4', label: 'Review Results', x: 300, y: 250, type: 'task', status: 'pending' },
  ],
  edges = [
    { from: '1', to: '2' },
    { from: '1', to: '3' },
    { from: '2', to: '4' },
    { from: '3', to: '4' },
  ],
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return '#3b82f6';
      case 'completed':
        return '#10b981';
      case 'failed':
        return '#ef4444';
      case 'pending':
        return '#f59e0b';
      default:
        return '#6b6258';
    }
  };

  const getNodeRadius = (type: string) => {
    switch (type) {
      case 'task':
        return 40;
      case 'subtask':
        return 30;
      case 'resource':
        return 25;
      default:
        return 30;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = '#14110d';
    ctx.fillRect(0, 0, width, height);

    // Draw edges
    ctx.strokeStyle = 'rgba(245, 240, 232, 0.2)';
    ctx.lineWidth = 2;
    edges.forEach((edge) => {
      const fromNode = nodes.find((n) => n.id === edge.from);
      const toNode = nodes.find((n) => n.id === edge.to);
      if (fromNode && toNode) {
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();
      }
    });

    // Draw nodes
    nodes.forEach((node) => {
      const radius = getNodeRadius(node.type);
      const color = getStatusColor(node.status);

      // Node circle
      ctx.fillStyle = color + '20';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Status indicator
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(node.x + radius - 8, node.y - radius + 8, 4, 0, Math.PI * 2);
      ctx.fill();

      // Label
      ctx.fillStyle = '#f5f0e8';
      ctx.font = '12px JetBrains Mono';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label, node.x, node.y);
    });

    // Draw grid
    ctx.strokeStyle = 'rgba(245, 240, 232, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = 50;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }, [nodes, edges]);

  return (
    <div className="w-full h-full flex flex-col bg-background">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <h3 className="text-xs font-semibold text-foreground">Spatial Architecture Canvas</h3>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{nodes.length} nodes</span>
          <span>•</span>
          <span>{edges.length} edges</span>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={800}
        height={400}
        className="flex-1 bg-background"
      />
      <div className="px-3 py-2 border-t border-border text-xs text-muted-foreground space-y-1">
        <div>Blue: Running • Green: Completed • Red: Failed • Amber: Pending</div>
        <div>Larger circles: Main tasks • Smaller circles: Subtasks</div>
      </div>
    </div>
  );
};
