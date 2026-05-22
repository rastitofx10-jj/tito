# ECOS Studio v1.0

**An advanced AI coding agent workspace with full transparency, control, and trust.**

ECOS Studio is a professional-grade interface for orchestrating LLM-powered coding agents. It combines a minimalist design philosophy with powerful agentic capabilities, enabling developers to monitor, control, and collaborate with AI agents across complex missions with full visibility into reasoning, trust state, and actions.

---

## Core Features

### 1. **3-Zone Layout**
- **Left Rail** (56px, icon-only): Minimalist navigation and Mission Dock
- **Central Zone**: Monaco Editor with 4 modes (Editor, Preview, Terminal, Canvas)
- **Right Stream**: Activity Timeline + Command Input for agent interaction

### 2. **Warm Dark Workshop Design System**
- Professional, grounded aesthetic with no cheap neon gradients
- Warm near-black base (`#14110d`) with cream text (`#f5f0e8`)
- Semantic color tokens: amber (caution), green (healthy), blue (running), red (error)
- Disciplined typography: Geist (UI) + JetBrains Mono (code)

### 3. **Active Model Pill (PIL)**
- Displays current provider name and color-coded trust dot
- Click to open floating widget showing:
  - Full provider roster with trust bars
  - Domain win rates
  - Latency sparklines
  - One-click provider override

### 4. **HITL Amber State**
- Workspace border shifts amber when human approval required
- Banner slides in with:
  - Numbered Intent Preview plan
  - Inline diff view
  - Bayesian trust score
  - Keyboard-accessible actions: [G] Proceed, [E] Edit, [X] Handle Myself

### 5. **Activity Timeline**
- Chronological, filterable log of agent decisions and tool calls
- Each entry is an Action Receipt with:
  - Diff view (original vs. new code)
  - Rollback affordances
  - Memory chip recalls
  - Status indicators (pending, completed, failed)

### 6. **Memory Integration**
- Ambient memory recalls in timeline
- Semantic memory search
- Tool call history with context

### 7. **Autonomy Dial**
- 5-level control: Suggest → Draft → Execute with HITL → Execute with Audit → Full Autonomy
- Auto-steps down when provider trust drops below threshold
- Visible in topbar with current level

### 8. **Mission Dock**
- Bottom of Left Rail shows background task visibility
- Displays running, scheduled, completed, and failed missions
- Progress indicators for long-running tasks

### 9. **Cognitive Confidence Indicator**
- Topbar shows active Strategy Engine strategy name
- Success rate bar with hover tooltip
- Explains strategy and lists avoided failure signatures

### 10. **Command Palette (⌘K)**
- Universal control surface accessible without leaving editor
- Supports:
  - PIL model switching
  - Memory recalls
  - HITL approvals
  - Mission scheduling
  - Canvas mode activation
  - Inline code actions

### Bonus: **Spatial Canvas (⌘4)**
- Bidirectional visualization of code architecture
- Nodes represent files/tasks with status indicators
- Edges show dependencies
- Live updates as agent modifies code

---

## Architecture

```
client/
  src/
    components/
      EcosWorkspace.tsx          # Main workspace orchestrator
      Topbar.tsx                 # Provider pill, confidence, autonomy
      LeftRail.tsx               # Icon-only navigation
      CentralZone.tsx            # Monaco + mode switcher
      RightStream.tsx            # Activity timeline + input
      HITLBanner.tsx             # Amber approval banner
      PILWidget.tsx              # Provider intelligence layer
      ActionReceipt.tsx           # Timeline entry with diff/rollback
      CanvasVisualization.tsx     # Spatial architecture canvas
      MonacoEditor.tsx            # Monaco editor wrapper
      CommandPalette.tsx          # ⌘K universal control
      MissionDock.tsx             # Background task visibility
    pages/
      Home.tsx                   # Landing page
    lib/
      trpc.ts                    # tRPC client
    index.css                    # Warm Dark Workshop design tokens

server/
  routers.ts                     # tRPC procedures (auth, features)
  db.ts                          # Database query helpers
  _core/
    index.ts                     # Express server + OAuth
    context.ts                   # tRPC context builder
    oauth.ts                     # Manus OAuth integration
    llm.ts                       # LLM invocation helpers
    notification.ts              # Owner notifications
    storage.ts                   # S3 file storage
    ...

drizzle/
  schema.ts                      # Database tables
  migrations/                    # SQL migrations

shared/
  const.ts                       # Shared constants
  types.ts                       # Shared TypeScript types
```

---

## Design Tokens

### Colors
- **Background**: `#14110d` (warm near-black)
- **Foreground**: `#f5f0e8` (cream)
- **Accent**: `#d97706` (amber)
- **Semantic Amber**: `#f59e0b` (caution)
- **Semantic Green**: `#10b981` (healthy)
- **Semantic Blue**: `#3b82f6` (running)
- **Semantic Red**: `#ef4444` (error)

### Typography
- **UI Font**: Geist (sans-serif)
- **Code Font**: JetBrains Mono (monospace)
- **Base Size**: 12px (small, dense)

### Spacing
- Grid: 4px base unit
- Padding: 8px, 12px, 16px, 24px
- Gap: 8px, 12px, 16px

### Animations
- Transitions: 200ms cubic-bezier(0.23, 1, 0.32, 1) (snappy ease-out)
- No animations for keyboard-initiated actions
- Minimal motion for high-frequency interactions

---

## Getting Started

### Prerequisites
- Node.js 22+
- pnpm 10+
- MySQL/TiDB database

### Installation

```bash
# Clone the repository
gh repo clone rastitofx10-jj/tito

# Install dependencies
cd ecos-studio-v1
pnpm install

# Set up environment variables
# (Automatically injected by Manus platform)

# Run development server
pnpm dev

# Open browser to http://localhost:3000
```

### Development Workflow

1. **Design Changes**: Edit `client/src/index.css` for tokens and global styles
2. **Component Changes**: Edit files in `client/src/components/`
3. **Backend Changes**: Edit `server/routers.ts` for tRPC procedures
4. **Database Changes**: Update `drizzle/schema.ts`, run `pnpm drizzle-kit generate`, then apply SQL via `webdev_execute_sql`
5. **Testing**: Run `pnpm test` for vitest specs
6. **Build**: Run `pnpm build` for production bundle

---

## Key Design Decisions

### Why 3-Zone Layout?
The 3-zone layout balances information density with cognitive clarity. The Left Rail stays minimal (icon-only) to avoid visual clutter, the Central Zone focuses on the primary task (code editing), and the Right Stream provides asynchronous feedback without interrupting flow.

### Why Warm Dark Workshop?
Professional tools should feel grounded and intentional, not trendy. The warm near-black base reduces eye strain, the cream text provides high contrast, and the semantic color system creates instant visual feedback without relying on user training.

### Why Keyboard Shortcuts Over Buttons?
Power users spend 90% of their time in the editor. Keyboard shortcuts (⌘K, ⌘1-4) keep them there, reducing context switching and cognitive load. Buttons are secondary affordances for discovery.

### Why Action Receipts?
Black-box AI is untrustworthy. Every agent action must produce an Action Receipt (what changed, where, diff, rollback hook) so users can verify, understand, and undo. This builds trust and enables safe autonomy.

---

## Roadmap

### v1.1 (Backend Integration)
- [ ] Wire Monaco Editor to workspace API
- [ ] Implement SSE stream for Activity Timeline
- [ ] Create HITL approval endpoints
- [ ] Wire PIL model selection
- [ ] Implement mission scheduling

### v1.2 (Advanced Features)
- [ ] Real-time collaboration (multi-user editing)
- [ ] Advanced memory system (semantic search, vector DB)
- [ ] Custom strategy engine
- [ ] Webhook integrations
- [ ] Analytics dashboard

### v2.0 (Expansion)
- [ ] Mobile app (React Native)
- [ ] VS Code extension
- [ ] Self-hosted deployment
- [ ] Enterprise SSO
- [ ] Advanced audit logging

---

## Contributing

ECOS Studio is built for professional developers. Contributions should maintain the design philosophy:

- **Minimalist**: Remove before you add
- **Intentional**: Every pixel serves a purpose
- **Accessible**: Keyboard-first, then mouse
- **Professional**: No gradients, no animations without reason

---

## License

MIT

---

## Support

For issues, feature requests, or questions, open an issue on GitHub or contact the ECOS team.

---

**Built with ❤️ by the ECOS team. Designed for developers who demand control.**
