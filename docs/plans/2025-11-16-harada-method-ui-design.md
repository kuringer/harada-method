# Harada Method UI Design

**Date:** 2025-11-16
**Status:** Approved
**Type:** Greenfield Project

## Overview

A web-based UI for creating and managing Harada Method goal charts. The Harada Method is a Japanese goal-setting framework that uses a structured 9x9 grid to organize a long-term goal, 4 key tasks, and 16 supporting actions.

## Requirements

- **Platform:** Web app (browser-based)
- **User Scope:** Single user with local storage only
- **Primary Focus:** Goal chart creation and editing
- **Tech Stack:** React + Vite + TypeScript + LocalStorage

## Architecture

### Tech Stack

- **React 18** with TypeScript for type safety
- **Vite** for fast development and optimized builds
- **LocalStorage API** for data persistence
- **Tailwind CSS** for styling
- **React Hook Form** for any settings/input forms
- **Optional:** React Beautiful DnD for drag-and-drop reordering

### Project Structure

```
harada-method/
├── src/
│   ├── components/
│   │   ├── HaradaChart.tsx          # Main chart container
│   │   ├── CenterGoal.tsx           # Central goal cell
│   │   ├── KeyTask.tsx              # 4 key task cells
│   │   ├── SupportingAction.tsx     # 16 action cells
│   │   └── ChartGrid.tsx            # Grid layout wrapper
│   ├── hooks/
│   │   ├── useLocalStorage.ts       # Persist chart data
│   │   └── useHaradaChart.ts        # Chart state management
│   ├── types/
│   │   └── harada.ts                # TypeScript interfaces
│   ├── utils/
│   │   └── storage.ts               # LocalStorage helpers
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Data Model

### TypeScript Interfaces

```typescript
interface HaradaChart {
  id: string;
  createdAt: string;
  updatedAt: string;
  centerGoal: Goal;
  keyTasks: [KeyTask, KeyTask, KeyTask, KeyTask];
}

interface Goal {
  text: string;
  description?: string;
}

interface KeyTask {
  id: string;
  text: string;
  position: 'top' | 'right' | 'bottom' | 'left';
  supportingActions: [Action, Action, Action, Action];
}

interface Action {
  id: string;
  text: string;
  completed?: boolean;
}
```

### Grid Layout

The traditional Harada Method uses a 9x9 grid:

- **Center (1 cell):** Long-term goal
- **4 Key Tasks:** Positioned top, right, bottom, left
- **16 Supporting Actions:** 4 actions per key task

Visual representation:

```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│ A1  │ A2  │ A3  │ A4  │ KT1 │ A5  │ A6  │ A7  │ A8  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ A9  │     │     │     │     │     │     │     │ A10 │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ A11 │     │     │     │     │     │     │     │ A12 │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ A13 │     │     │     │     │     │     │     │ A14 │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ KT4 │     │     │     │GOAL │     │     │     │ KT2 │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ A15 │     │     │     │     │     │     │     │ A16 │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ A17 │     │     │     │     │     │     │     │ A18 │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ A19 │     │     │     │     │     │     │     │ A20 │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ A21 │ A22 │ A23 │ A24 │ KT3 │ A25 │ A26 │ A27 │ A28 │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
```

Where:
- **GOAL** = Center goal
- **KT1-4** = Key Tasks (top, right, bottom, left)
- **A1-A28** = Supporting actions (4 per key task)

## Component Architecture

### 1. HaradaChart Component (Main Container)
- Manages overall chart state
- Handles save/load from localStorage
- Renders the ChartGrid with all child components
- Provides edit mode toggle

### 2. ChartGrid Component
- CSS Grid layout (9x9)
- Responsive design (stacks on mobile)
- Click-to-edit functionality for cells

### 3. CenterGoal Component
- Editable text area for main goal
- Optional description field
- Visual emphasis (larger font, highlighted)

### 4. KeyTask Component
- Editable task title
- Position-aware styling
- Expands to show its 4 supporting actions

### 5. SupportingAction Component
- Simple editable text input
- Optional checkbox for completion tracking (for future daily tracking feature)
- Numbered or bulleted display

## State Management

### Custom Hook: useHaradaChart

```typescript
function useHaradaChart() {
  const [chart, setChart] = useLocalStorage<HaradaChart>('harada-chart', getDefaultChart());
  const [editingCell, setEditingCell] = useState<string | null>(null);

  const updateCenterGoal = (text: string) => { /* ... */ };
  const updateKeyTask = (position: string, text: string) => { /* ... */ };
  const updateAction = (taskId: string, actionId: string, text: string) => { /* ... */ };
  const exportChart = () => { /* ... */ };

  return {
    chart,
    editingCell,
    updateCenterGoal,
    updateKeyTask,
    updateAction,
    exportChart
  };
}
```

### Custom Hook: useLocalStorage

- Syncs state with localStorage automatically
- Handles JSON serialization/parsing
- Debounced writes to avoid excessive storage calls (500ms delay)
- Returns same API as useState

### Data Flow

1. User clicks cell → `setEditingCell(cellId)`
2. User types → Component updates local state
3. User blurs/saves → Call update function (e.g., `updateAction`)
4. Update function modifies chart state
5. `useLocalStorage` hook auto-saves to localStorage
6. React re-renders affected components

## LocalStorage Strategy

### Storage Key
`harada-chart`

### Data Structure
```json
{
  "id": "uuid-v4",
  "createdAt": "2025-11-16T10:30:00Z",
  "updatedAt": "2025-11-16T14:20:00Z",
  "centerGoal": {
    "text": "Become a senior software engineer",
    "description": "Within 2 years..."
  },
  "keyTasks": [
    {
      "id": "kt-1",
      "text": "Master system design",
      "position": "top",
      "supportingActions": [
        { "id": "a-1", "text": "Read system design books", "completed": false },
        { "id": "a-2", "text": "Practice mock interviews", "completed": false },
        { "id": "a-3", "text": "Build distributed systems", "completed": false },
        { "id": "a-4", "text": "Study case studies", "completed": false }
      ]
    },
    ...
  ]
}
```

### Features
- **Version tracking:** Include schema version for future migrations
- **Backup/restore:** Export button creates downloadable JSON
- **Import:** File upload to restore from backup
- **Clear data:** Reset button with confirmation dialog

## UI/UX Design

### Design Principles
- **Clean & minimal:** Focus on content, not decoration
- **Clear hierarchy:** Center goal visually prominent
- **Easy editing:** Clear affordances for editable cells
- **Responsive:** Mobile-friendly stacked layout
- **Print-friendly:** CSS print styles for physical copies

### UI Features
- **Inline editing:** Click any cell to edit text
- **Auto-save:** Debounced saves to localStorage (500ms delay)
- **Visual feedback:** Highlight active cell being edited
- **Empty state:** Helpful placeholder text in empty cells
- **Export:** Button to export chart as JSON or print-friendly view

### Styling with Tailwind CSS

**Color Scheme:**
- Center Goal: Highlighted (blue/teal accent - `bg-blue-100 border-blue-500`)
- Key Tasks: Medium emphasis (`border-gray-400`)
- Supporting Actions: Light (`border-gray-200`, smaller text)
- Active edit: Yellow/amber highlight (`ring-2 ring-amber-400`)

**Typography:**
- Center Goal: Large (`text-2xl font-bold`)
- Key Tasks: Medium (`text-lg font-semibold`)
- Actions: Base (`text-base`)
- Monospace numbers for action numbering

**Responsive Behavior:**
- Desktop: Full 9x9 grid
- Tablet: Simplified stacked view with sections
- Mobile: Linear flow (Goal → Task 1 + Actions → Task 2 + Actions...)

## Future Enhancements (Out of Scope for MVP)

- Daily tracking mode with checkboxes
- Progress visualization (charts/graphs)
- Multiple charts support
- Cloud sync / multi-device support
- Templates for common goals
- Print/PDF export with custom styling
- Sharing charts (read-only links)

## Success Criteria

- [ ] User can create a new Harada chart
- [ ] User can edit center goal, key tasks, and supporting actions
- [ ] Changes persist across browser sessions (localStorage)
- [ ] Grid displays correctly on desktop and mobile
- [ ] User can export chart as JSON
- [ ] User can import chart from JSON file
- [ ] Clean, minimal UI that doesn't distract from content
- [ ] No build errors, TypeScript type safety maintained
