# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
pnpm dev      # Start Vite dev server (http://localhost:5173)
pnpm build    # TypeScript type check + Vite production build
pnpm preview  # Preview production build locally
```

## Tech Stack

- **Vite 6** — bundler and dev server
- **React 19** — UI library
- **TypeScript 5.7** — type checking (strict mode, `noEmit`)
- **Tailwind CSS 4** — utility-first CSS (`@tailwindcss/vite` plugin)
- **shadcn/ui (base-nova style)** — component system built on `@base-ui/react` v1
- **lucide-react** — icons
- **class-variance-authority + tailwind-merge** — component class composition (`cn()` utility)

## Architecture

The app is a multi-agent group chat interface where users create project chat groups with AI agents (admin, leader, coder, tester, docs) and collaborate via messaging.

### Directory Structure

```
frontend/
├── src/
│   ├── main.tsx              # Entry point
│   ├── App.tsx               # Root component: ChatProvider → GroupSidebar + ChatWindow
│   ├── index.css             # Global styles, Tailwind imports, CSS variables (dark theme)
│   ├── components/
│   │   ├── chat-window.tsx   # Main chat area: header, message list, input
│   │   ├── group-sidebar.tsx # Left sidebar: group list with online counts & previews
│   │   ├── message-bubble.tsx# Individual chat message rendering
│   │   ├── message-input.tsx # Textarea with @mention support
│   │   ├── member-panel.tsx  # Sheet overlay showing group members
│   │   ├── role-avatar.tsx   # Avatar with role-based colors & status dot
│   │   ├── typing-indicator.tsx # "...is typing" animation
│   │   ├── code-block.tsx    # Syntax-highlighted code display
│   │   ├── agent-selector.tsx# Agent picker for group creation
│   │   ├── create-group-dialog.tsx # Dialog for creating new project groups
│   │   └── ui/               # shadcn/ui primitives (button, dialog, sheet, input, etc.)
│   └── lib/
│       ├── types.ts          # Core types: Member, ChatMessage, Group, AgentRole
│       ├── mock-data.ts      # Seed data: 3 groups, 7 members, 9 initial messages
│       ├── chat-store.tsx    # React Context provider: state management for groups & messages
│       ├── role-config.ts    # Role/status/task label + color configs
│       ├── format-time.ts    # Relative time formatting (zh-CN)
│       └── utils.ts          # cn() class merge utility
├── public/                   # Static assets (icons, placeholders)
└── index.html                # Vite entry HTML
```

### Key Design Patterns

1. **State Management**: React Context (`ChatContext`) in `chat-store.tsx`. Provides groups, messages, members, and actions (sendMessage, createGroup, updateGroupMembers). Simulated agent replies triggered by `@mentions`.

2. **Component Tree**: `App` → `ChatProvider` → `GroupSidebar` + `ChatWindow` → `MemberPanel` / `MessageBubble[]` / `MessageInput`

3. **Styling**: All styles via Tailwind utility classes. CSS variables defined in `:root` for theme colors, role colors, and status colors. Dark mode only (`class="dark"` on `<html>`).

4. **Path Aliases**: `@/` maps to `src/` (configured in both `vite.config.ts` and `tsconfig.json`).

5. **`@base-ui/react` render prop**: Unlike Radix UI's `asChild`, Base UI uses a `render` prop to customize the trigger element (e.g., `<DialogTrigger render={<button />}>`).

### Component Conventions

- Functional components with named exports
- Props typed inline or via imported types
- No CSS modules — all styling via Tailwind `className`
- Relaxed TypeScript (`skipLibCheck: true`, `ignoreBuildErrors` through next was removed)
