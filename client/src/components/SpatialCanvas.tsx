import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface TaskNode {
  id: string;
  label: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  x: number;
  y: number;
  dependencies: string[];
}

interface SpatialCanvasProps {
  tasks?: TaskNode[];
  onTaskSelect?: (taskId: string) => void;
}

export const SpatialCanvas: React.FC<SpatialCanvasProps> = ({
  tasks = [],
  onTaskSelect,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  const mockTasks: TaskNode[] = [
    {
      id: 'task-1',
      label: 'Analyze Code',
      status: 'completed',
      x: 100,
      y: 100,
      dependencies: [],
    },
    {
      id: 'task-2',
      label: 'Generate Tests',
      status: 'running',
      x: 300,
      y: 100,
      dependencies: ['task-1'],
    },
    {
      id: 'task-3',
      label: 'Review Changes',
      status: 'pending',
      x: 500,
      y: 100,
      dependencies: ['task-2'],
    },
    {
      id: 'task-4',
      label: 'Refactor Code',
      status: 'pending',
      x: 200,
      y: 300,
      dependencies: ['task-1'],
    },
    {
      id: 'task-5',
      label: 'Deploy',
      status: 'pending',
      x: 400,
      y: 300,
      dependencies: ['task-3', 'task-4'],
    },
  ];

  const displayTasks = tasks.length > 0 ? tasks : mockTasks;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'running':
        return '#3b82f6';
      case 'pending':
        return '#6b6258';
      case 'failed':
        return '#ef4444';
      default:
        return '#6b6258';
    }
  };

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.2, 3));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.2, 0.5));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom((z) => Math.max(0.5, Math.min(z + delta, 3)));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 2) return; // Right-click for pan
    const startX = e.clientX;
    const startY = e.clientY;
    const startPan = { ...pan };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      setPan({
        x: startPan.x + (moveEvent.clientX - startX) / zoom,
        y: startPan.y + (moveEvent.clientY - startY) / zoom,
      });
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div className="w-full h-full flex flex-col bg-background">
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border">
        <button
          onClick={handleZoomIn}
          className="p-2 rounded hover:bg-muted transition-smooth"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4 text-muted-foreground" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 rounded hover:bg-muted transition-smooth"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4 text-muted-foreground" />
        </button>
        <div className="text-xs text-muted-foreground">{Math.round(zoom * 100)}%</div>
        <div className="flex-1" />
        <button
          onClick={handleReset}
          className="p-2 rounded hover:bg-muted transition-smooth"
          title="Reset View"
        >
          <RotateCcw className="w-4 h-4 text-muted-foreground" />
        </button>
        <div className="text-xs text-muted-foreground">Right-click to pan</div>
      </div>

      {/* Canvas */}
      <div className="flex-1 overflow-hidden bg-background relative">
        <svg
          ref={svgRef}
          className="w-full h-full"
          onWheel={handleMouseWheel}
          onMouseDown={handleMouseDown}
          onContextMenu={(e) => e.preventDefault()}
        >
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#6b6258" />
            </marker>
            <marker
              id="arrowhead-active"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
            </marker>
          </defs>

          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
            {/* Draw dependency links */}
            {displayTasks.map((task) =>
              task.dependencies.map((depId) => {
                const depTask = displayTasks.find((t) => t.id === depId);
                if (!depTask) return null;

                const isActive =
                  task.status === 'running' || depTask.status === 'running';

                return (
                  <line
                    key={`link-${depId}-${task.id}`}
                    x1={depTask.x + 40}
                    y1={depTask.y}
                    x2={task.x - 40}
                    y2={task.y}
                    stroke={isActive ? '#3b82f6' : '#6b6258'}
                    strokeWidth="2"
                    markerEnd={isActive ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
                    opacity="0.6"
                  />
                );
              })
            )}

            {/* Draw task nodes */}
            {displayTasks.map((task) => (
              <g
                key={task.id}
                onClick={() => {
                  setSelectedTask(task.id);
                  onTaskSelect?.(task.id);
                }}
                style={{ cursor: 'pointer' }}
              >
                {/* Node circle */}
                <circle
                  cx={task.x}
                  cy={task.y}
                  r="40"
                  fill={getStatusColor(task.status)}
                  opacity="0.2"
                  stroke={getStatusColor(task.status)}
                  strokeWidth="2"
                  className={`transition-all ${
                    selectedTask === task.id ? 'opacity-40' : 'opacity-20 hover:opacity-30'
                  }`}
                />

                {/* Inner circle for status indicator */}
                <circle
                  cx={task.x}
                  cy={task.y}
                  r="28"
                  fill="none"
                  stroke={getStatusColor(task.status)}
                  strokeWidth={selectedTask === task.id ? '3' : '1.5'}
                  opacity="0.8"
                  className="transition-all"
                />

                {/* Status dot */}
                <circle
                  cx={task.x + 30}
                  cy={task.y - 30}
                  r="6"
                  fill={getStatusColor(task.status)}
                  className={
                    task.status === 'running' ? 'animate-pulse' : ''
                  }
                />

                {/* Label */}
                <text
                  x={task.x}
                  y={task.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs font-semibold fill-foreground pointer-events-none"
                  fontSize="12"
                >
                  {task.label.split(' ')[0]}
                </text>

                {/* Tooltip on hover */}
                <title>{task.label}</title>
              </g>
            ))}
          </g>
        </svg>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg p-3 text-xs space-y-1">
          <div className="font-semibold text-foreground mb-2">Status Legend</div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green" />
            <span className="text-muted-foreground">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue animate-pulse" />
            <span className="text-muted-foreground">Running</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-muted" />
            <span className="text-muted-foreground">Pending</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red" />
            <span className="text-muted-foreground">Failed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
