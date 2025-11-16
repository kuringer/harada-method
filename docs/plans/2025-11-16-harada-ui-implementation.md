# Harada Method UI Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build an interactive web UI for creating and editing Harada Method goal charts with localStorage persistence.

**Architecture:** React components for 9x9 grid layout with center goal, 4 key tasks, and 16 supporting actions. Custom hooks manage state and localStorage sync. Inline editing with auto-save. Tailwind CSS for styling.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, LocalStorage API

---

## Task 1: Setup Tailwind CSS

**Files:**
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Modify: `src/index.css`

**Step 1: Create Tailwind config**

```javascript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**Step 2: Create PostCSS config**

```javascript
// postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

**Step 3: Update index.css with Tailwind directives**

Replace entire contents of `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
}

body {
  margin: 0;
  min-height: 100vh;
  background-color: #f5f5f5;
}
```

**Step 4: Verify Tailwind works**

Run: `npm run dev`
Expected: Dev server starts without errors, page loads

**Step 5: Commit**

```bash
git add tailwind.config.js postcss.config.js src/index.css
git commit -m "feat: setup Tailwind CSS"
```

---

## Task 2: Define TypeScript Types

**Files:**
- Create: `src/types/harada.ts`

**Step 1: Write types file**

```typescript
// src/types/harada.ts
export type TaskPosition = 'top' | 'right' | 'bottom' | 'left';

export interface Action {
  id: string;
  text: string;
  completed?: boolean;
}

export interface KeyTask {
  id: string;
  text: string;
  position: TaskPosition;
  supportingActions: [Action, Action, Action, Action];
}

export interface Goal {
  text: string;
  description?: string;
}

export interface HaradaChart {
  id: string;
  createdAt: string;
  updatedAt: string;
  centerGoal: Goal;
  keyTasks: [KeyTask, KeyTask, KeyTask, KeyTask];
}
```

**Step 2: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds with no errors

**Step 3: Commit**

```bash
git add src/types/harada.ts
git commit -m "feat: add TypeScript types for Harada chart"
```

---

## Task 3: Create LocalStorage Utility

**Files:**
- Create: `src/utils/storage.ts`

**Step 1: Write storage utility**

```typescript
// src/utils/storage.ts
import { HaradaChart } from '../types/harada';

const STORAGE_KEY = 'harada-chart';

export const loadChart = (): HaradaChart | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as HaradaChart;
  } catch (error) {
    console.error('Failed to load chart from localStorage:', error);
    return null;
  }
};

export const saveChart = (chart: HaradaChart): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chart));
  } catch (error) {
    console.error('Failed to save chart to localStorage:', error);
  }
};

export const clearChart = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear chart from localStorage:', error);
  }
};

export const exportChart = (chart: HaradaChart): void => {
  const dataStr = JSON.stringify(chart, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

  const exportFileDefaultName = `harada-chart-${chart.id}.json`;

  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const importChart = (file: File): Promise<HaradaChart> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const chart = JSON.parse(e.target?.result as string) as HaradaChart;
        resolve(chart);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};
```

**Step 2: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add src/utils/storage.ts
git commit -m "feat: add localStorage utility functions"
```

---

## Task 4: Create Default Chart Factory

**Files:**
- Create: `src/utils/defaultChart.ts`

**Step 1: Write default chart factory**

```typescript
// src/utils/defaultChart.ts
import { HaradaChart, KeyTask, Action } from '../types/harada';
import { v4 as uuidv4 } from 'uuid';

const createEmptyAction = (): Action => ({
  id: uuidv4(),
  text: '',
  completed: false,
});

const createEmptyKeyTask = (position: 'top' | 'right' | 'bottom' | 'left'): KeyTask => ({
  id: uuidv4(),
  text: '',
  position,
  supportingActions: [
    createEmptyAction(),
    createEmptyAction(),
    createEmptyAction(),
    createEmptyAction(),
  ],
});

export const createDefaultChart = (): HaradaChart => {
  return {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    centerGoal: {
      text: '',
      description: '',
    },
    keyTasks: [
      createEmptyKeyTask('top'),
      createEmptyKeyTask('right'),
      createEmptyKeyTask('bottom'),
      createEmptyKeyTask('left'),
    ],
  };
};
```

**Step 2: Install uuid dependency**

Run: `npm install uuid && npm install --save-dev @types/uuid`
Expected: Dependencies installed

**Step 3: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds

**Step 4: Commit**

```bash
git add src/utils/defaultChart.ts package.json package-lock.json
git commit -m "feat: add default chart factory with uuid"
```

---

## Task 5: Create useLocalStorage Hook

**Files:**
- Create: `src/hooks/useLocalStorage.ts`

**Step 1: Write useLocalStorage hook**

```typescript
// src/hooks/useLocalStorage.ts
import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  // Get initial value from localStorage or use provided initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  // Debounced save to localStorage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        window.localStorage.setItem(key, JSON.stringify(storedValue));
      } catch (error) {
        console.error(`Error saving ${key} to localStorage:`, error);
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(timeoutId);
  }, [key, storedValue]);

  // Wrapped setValue to match useState API
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
    } catch (error) {
      console.error(`Error in setValue for ${key}:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
```

**Step 2: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add src/hooks/useLocalStorage.ts
git commit -m "feat: add useLocalStorage hook with debouncing"
```

---

## Task 6: Create useHaradaChart Hook

**Files:**
- Create: `src/hooks/useHaradaChart.ts`

**Step 1: Write useHaradaChart hook**

```typescript
// src/hooks/useHaradaChart.ts
import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { HaradaChart, TaskPosition } from '../types/harada';
import { createDefaultChart } from '../utils/defaultChart';

export function useHaradaChart() {
  const [chart, setChart] = useLocalStorage<HaradaChart>(
    'harada-chart',
    createDefaultChart()
  );

  const [editingCell, setEditingCell] = useState<string | null>(null);

  const updateCenterGoal = useCallback((text: string, description?: string) => {
    setChart((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      centerGoal: {
        text,
        description: description ?? prev.centerGoal.description,
      },
    }));
  }, [setChart]);

  const updateKeyTask = useCallback((position: TaskPosition, text: string) => {
    setChart((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      keyTasks: prev.keyTasks.map((task) =>
        task.position === position ? { ...task, text } : task
      ) as [typeof prev.keyTasks[0], typeof prev.keyTasks[1], typeof prev.keyTasks[2], typeof prev.keyTasks[3]],
    }));
  }, [setChart]);

  const updateAction = useCallback(
    (taskPosition: TaskPosition, actionIndex: number, text: string) => {
      setChart((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        keyTasks: prev.keyTasks.map((task) =>
          task.position === taskPosition
            ? {
                ...task,
                supportingActions: task.supportingActions.map((action, idx) =>
                  idx === actionIndex ? { ...action, text } : action
                ) as [typeof task.supportingActions[0], typeof task.supportingActions[1], typeof task.supportingActions[2], typeof task.supportingActions[3]],
              }
            : task
        ) as [typeof prev.keyTasks[0], typeof prev.keyTasks[1], typeof prev.keyTasks[2], typeof prev.keyTasks[3]],
      }));
    },
    [setChart]
  );

  const resetChart = useCallback(() => {
    setChart(createDefaultChart());
  }, [setChart]);

  const loadChart = useCallback((newChart: HaradaChart) => {
    setChart(newChart);
  }, [setChart]);

  return {
    chart,
    editingCell,
    setEditingCell,
    updateCenterGoal,
    updateKeyTask,
    updateAction,
    resetChart,
    loadChart,
  };
}
```

**Step 2: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add src/hooks/useHaradaChart.ts
git commit -m "feat: add useHaradaChart hook for chart state management"
```

---

## Task 7: Create CenterGoal Component

**Files:**
- Create: `src/components/CenterGoal.tsx`

**Step 1: Write CenterGoal component**

```typescript
// src/components/CenterGoal.tsx
import { useState } from 'react';
import { Goal } from '../types/harada';

interface CenterGoalProps {
  goal: Goal;
  isEditing: boolean;
  onEdit: () => void;
  onBlur: () => void;
  onUpdate: (text: string, description?: string) => void;
}

export function CenterGoal({ goal, isEditing, onEdit, onBlur, onUpdate }: CenterGoalProps) {
  const [localText, setLocalText] = useState(goal.text);

  const handleBlur = () => {
    onUpdate(localText);
    onBlur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === 'Escape') {
      setLocalText(goal.text);
      onBlur();
    }
  };

  return (
    <div
      className={`
        p-6 border-4 rounded-lg transition-all cursor-pointer
        ${isEditing
          ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-300'
          : 'border-blue-400 bg-blue-100 hover:bg-blue-200'
        }
      `}
      onClick={!isEditing ? onEdit : undefined}
    >
      {isEditing ? (
        <textarea
          value={localText}
          onChange={(e) => setLocalText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="Enter your long-term goal..."
          className="w-full text-2xl font-bold text-center bg-transparent border-none outline-none resize-none"
          autoFocus
          rows={3}
        />
      ) : (
        <div className="text-2xl font-bold text-center text-gray-800 min-h-[3rem]">
          {goal.text || (
            <span className="text-gray-400 italic">Click to set your goal</span>
          )}
        </div>
      )}
    </div>
  );
}
```

**Step 2: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add src/components/CenterGoal.tsx
git commit -m "feat: add CenterGoal component with inline editing"
```

---

## Task 8: Create SupportingAction Component

**Files:**
- Create: `src/components/SupportingAction.tsx`

**Step 1: Write SupportingAction component**

```typescript
// src/components/SupportingAction.tsx
import { useState } from 'react';
import { Action } from '../types/harada';

interface SupportingActionProps {
  action: Action;
  index: number;
  isEditing: boolean;
  onEdit: () => void;
  onBlur: () => void;
  onUpdate: (text: string) => void;
}

export function SupportingAction({
  action,
  index,
  isEditing,
  onEdit,
  onBlur,
  onUpdate,
}: SupportingActionProps) {
  const [localText, setLocalText] = useState(action.text);

  const handleBlur = () => {
    onUpdate(localText);
    onBlur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === 'Escape') {
      setLocalText(action.text);
      onBlur();
    }
  };

  return (
    <div
      className={`
        p-3 border rounded transition-all cursor-pointer
        ${isEditing
          ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-300'
          : 'border-gray-200 bg-white hover:bg-gray-50'
        }
      `}
      onClick={!isEditing ? onEdit : undefined}
    >
      <div className="flex items-start gap-2">
        <span className="text-xs text-gray-500 font-mono mt-1">{index + 1}.</span>
        {isEditing ? (
          <input
            type="text"
            value={localText}
            onChange={(e) => setLocalText(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            placeholder="Enter supporting action..."
            className="flex-1 bg-transparent border-none outline-none text-sm"
            autoFocus
          />
        ) : (
          <div className="flex-1 text-sm text-gray-700">
            {action.text || (
              <span className="text-gray-400 italic">Click to add action</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
```

**Step 2: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add src/components/SupportingAction.tsx
git commit -m "feat: add SupportingAction component with inline editing"
```

---

## Task 9: Create KeyTask Component

**Files:**
- Create: `src/components/KeyTask.tsx`

**Step 1: Write KeyTask component**

```typescript
// src/components/KeyTask.tsx
import { useState } from 'react';
import { KeyTask as KeyTaskType, TaskPosition } from '../types/harada';
import { SupportingAction } from './SupportingAction';

interface KeyTaskProps {
  task: KeyTaskType;
  editingCell: string | null;
  onEditCell: (cellId: string | null) => void;
  onUpdateTask: (text: string) => void;
  onUpdateAction: (actionIndex: number, text: string) => void;
}

export function KeyTask({
  task,
  editingCell,
  onEditCell,
  onUpdateTask,
  onUpdateAction,
}: KeyTaskProps) {
  const [localText, setLocalText] = useState(task.text);

  const taskCellId = `task-${task.position}`;
  const isEditingTask = editingCell === taskCellId;

  const handleTaskBlur = () => {
    onUpdateTask(localText);
    onEditCell(null);
  };

  const handleTaskKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleTaskBlur();
    }
    if (e.key === 'Escape') {
      setLocalText(task.text);
      onEditCell(null);
    }
  };

  return (
    <div className="space-y-3">
      {/* Key Task Header */}
      <div
        className={`
          p-4 border-2 rounded-lg transition-all cursor-pointer
          ${isEditingTask
            ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-300'
            : 'border-gray-400 bg-gray-100 hover:bg-gray-200'
          }
        `}
        onClick={!isEditingTask ? () => onEditCell(taskCellId) : undefined}
      >
        {isEditingTask ? (
          <input
            type="text"
            value={localText}
            onChange={(e) => setLocalText(e.target.value)}
            onBlur={handleTaskBlur}
            onKeyDown={handleTaskKeyDown}
            placeholder="Enter key task..."
            className="w-full text-lg font-semibold bg-transparent border-none outline-none"
            autoFocus
          />
        ) : (
          <div className="text-lg font-semibold text-gray-800">
            {task.text || (
              <span className="text-gray-400 italic">Click to add key task</span>
            )}
          </div>
        )}
      </div>

      {/* Supporting Actions */}
      <div className="space-y-2 pl-4">
        {task.supportingActions.map((action, index) => (
          <SupportingAction
            key={action.id}
            action={action}
            index={index}
            isEditing={editingCell === `action-${task.position}-${index}`}
            onEdit={() => onEditCell(`action-${task.position}-${index}`)}
            onBlur={() => onEditCell(null)}
            onUpdate={(text) => onUpdateAction(index, text)}
          />
        ))}
      </div>
    </div>
  );
}
```

**Step 2: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add src/components/KeyTask.tsx
git commit -m "feat: add KeyTask component with supporting actions"
```

---

## Task 10: Create HaradaChart Component

**Files:**
- Create: `src/components/HaradaChart.tsx`

**Step 1: Write HaradaChart component**

```typescript
// src/components/HaradaChart.tsx
import { useHaradaChart } from '../hooks/useHaradaChart';
import { CenterGoal } from './CenterGoal';
import { KeyTask } from './KeyTask';
import { exportChart, importChart, clearChart } from '../utils/storage';

export function HaradaChart() {
  const {
    chart,
    editingCell,
    setEditingCell,
    updateCenterGoal,
    updateKeyTask,
    updateAction,
    resetChart,
    loadChart,
  } = useHaradaChart();

  const handleExport = () => {
    exportChart(chart);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importChart(file);
      loadChart(imported);
      alert('Chart imported successfully!');
    } catch (error) {
      alert('Failed to import chart. Please check the file format.');
      console.error(error);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset your chart? This cannot be undone.')) {
      clearChart();
      resetChart();
    }
  };

  const topTask = chart.keyTasks.find((t) => t.position === 'top')!;
  const rightTask = chart.keyTasks.find((t) => t.position === 'right')!;
  const bottomTask = chart.keyTasks.find((t) => t.position === 'bottom')!;
  const leftTask = chart.keyTasks.find((t) => t.position === 'left')!;

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Harada Method</h1>
        <p className="text-lg text-gray-600">Goal Setting & Achievement System</p>
      </div>

      {/* Action Buttons */}
      <div className="mb-6 flex gap-3 justify-center">
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Export Chart
        </button>
        <label className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition cursor-pointer">
          Import Chart
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </label>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Reset Chart
        </button>
      </div>

      {/* Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Left Task */}
        <div className="order-2 lg:order-1">
          <KeyTask
            task={leftTask}
            editingCell={editingCell}
            onEditCell={setEditingCell}
            onUpdateTask={(text) => updateKeyTask('left', text)}
            onUpdateAction={(idx, text) => updateAction('left', idx, text)}
          />
        </div>

        {/* Center Column: Top, Goal, Bottom */}
        <div className="order-1 lg:order-2 space-y-8">
          <KeyTask
            task={topTask}
            editingCell={editingCell}
            onEditCell={setEditingCell}
            onUpdateTask={(text) => updateKeyTask('top', text)}
            onUpdateAction={(idx, text) => updateAction('top', idx, text)}
          />

          <CenterGoal
            goal={chart.centerGoal}
            isEditing={editingCell === 'center-goal'}
            onEdit={() => setEditingCell('center-goal')}
            onBlur={() => setEditingCell(null)}
            onUpdate={(text) => updateCenterGoal(text)}
          />

          <KeyTask
            task={bottomTask}
            editingCell={editingCell}
            onEditCell={setEditingCell}
            onUpdateTask={(text) => updateKeyTask('bottom', text)}
            onUpdateAction={(idx, text) => updateAction('bottom', idx, text)}
          />
        </div>

        {/* Right Column: Right Task */}
        <div className="order-3">
          <KeyTask
            task={rightTask}
            editingCell={editingCell}
            onEditCell={setEditingCell}
            onUpdateTask={(text) => updateKeyTask('right', text)}
            onUpdateAction={(idx, text) => updateAction('right', idx, text)}
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>Last updated: {new Date(chart.updatedAt).toLocaleString()}</p>
        <p className="mt-1">Changes are automatically saved to your browser</p>
      </div>
    </div>
  );
}
```

**Step 2: Verify TypeScript compiles**

Run: `npm run build`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add src/components/HaradaChart.tsx
git commit -m "feat: add HaradaChart main component with export/import"
```

---

## Task 11: Update App.tsx to Use HaradaChart

**Files:**
- Modify: `src/App.tsx`
- Delete: `src/App.css` (no longer needed)

**Step 1: Update App.tsx**

Replace entire contents:

```typescript
// src/App.tsx
import { HaradaChart } from './components/HaradaChart'

function App() {
  return <HaradaChart />
}

export default App
```

**Step 2: Delete App.css**

Run: `rm src/App.css`

**Step 3: Verify application builds**

Run: `npm run build`
Expected: Build succeeds

**Step 4: Test in browser**

Run: `npm run dev`
Expected: Dev server starts, navigate to localhost, app displays with editable chart

**Step 5: Commit**

```bash
git add src/App.tsx
git add -u src/App.css
git commit -m "feat: integrate HaradaChart into App"
```

---

## Task 12: Add Responsive Mobile Styling

**Files:**
- Modify: `src/components/HaradaChart.tsx`

**Step 1: Update grid layout for mobile**

In `HaradaChart.tsx`, update the grid container div:

```typescript
{/* Chart Grid */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
```

**Step 2: Add mobile-first instructions**

Add below the header, before action buttons:

```typescript
<div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg lg:hidden">
  <p className="text-sm text-blue-800">
    <strong>Mobile view:</strong> Your chart is displayed vertically.
    Tap any cell to edit.
  </p>
</div>
```

**Step 3: Test responsive layout**

Run: `npm run dev`
Expected: On mobile viewport (< 1024px), layout stacks vertically

**Step 4: Commit**

```bash
git add src/components/HaradaChart.tsx
git commit -m "feat: add responsive mobile layout"
```

---

## Task 13: Add Print Styles

**Files:**
- Modify: `src/index.css`

**Step 1: Add print media query to index.css**

Append to end of file:

```css
@media print {
  body {
    background-color: white;
  }

  button {
    display: none;
  }

  input[type="file"] {
    display: none;
  }

  .no-print {
    display: none;
  }

  @page {
    margin: 1cm;
  }
}
```

**Step 2: Mark action buttons as no-print**

In `HaradaChart.tsx`, add `no-print` class to action buttons div:

```typescript
<div className="mb-6 flex gap-3 justify-center no-print">
```

**Step 3: Test print preview**

Run: `npm run dev`
Navigate to app, open print preview (Cmd+P)
Expected: Buttons hidden, clean print layout

**Step 4: Commit**

```bash
git add src/index.css src/components/HaradaChart.tsx
git commit -m "feat: add print-friendly styles"
```

---

## Task 14: Final Testing & Verification

**Files:**
- None (testing only)

**Step 1: Test inline editing**

- Click center goal → verify editable
- Type text → verify updates
- Press Enter → verify saves
- Press Escape → verify cancels

**Step 2: Test localStorage persistence**

- Add text to multiple cells
- Refresh page
- Verify all text persists

**Step 3: Test export/import**

- Fill in chart with sample data
- Click Export → verify JSON downloads
- Click Reset → verify chart clears
- Click Import → upload exported JSON → verify data restores

**Step 4: Test all 4 key tasks + 16 actions**

- Verify each key task is editable
- Verify all 16 supporting actions (4 per task) are editable
- Verify numbering is correct (1-4 for each task)

**Step 5: Test responsive layout**

- Resize browser to mobile width
- Verify layout stacks correctly
- Verify all editing still works

**Step 6: Run production build**

Run: `npm run build`
Expected: Clean build, no errors, no warnings

**Step 7: Commit if any fixes were needed**

```bash
git add .
git commit -m "fix: address any issues found in testing"
```

---

## Task 15: Create README

**Files:**
- Create: `README.md`

**Step 1: Write README**

```markdown
# Harada Method - Goal Setting UI

A web-based application for creating and managing Harada Method goal charts.

## What is the Harada Method?

The Harada Method is a Japanese goal-setting framework that helps you achieve long-term goals through:
- 1 long-term goal (center)
- 4 key tasks that support your goal
- 16 supporting actions (4 per key task)

## Features

- ✅ Interactive 9x9 grid for goal charting
- ✅ Inline editing (click any cell to edit)
- ✅ Auto-save to localStorage
- ✅ Export/import charts as JSON
- ✅ Responsive design (mobile-friendly)
- ✅ Print-friendly layout

## Getting Started

### Development

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Usage

1. Click the **center goal** to set your long-term objective
2. Click each of the **4 key tasks** (top, right, bottom, left)
3. Fill in **4 supporting actions** for each key task
4. Your progress auto-saves to your browser
5. Export your chart as JSON for backup
6. Import a chart to restore from backup

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- LocalStorage API

## License

MIT
```

**Step 2: Commit README**

```bash
git add README.md
git commit -m "docs: add README with usage instructions"
```

---

## Completion Checklist

- [ ] Tailwind CSS configured
- [ ] TypeScript types defined
- [ ] LocalStorage utilities created
- [ ] Custom hooks implemented (useLocalStorage, useHaradaChart)
- [ ] All components created (CenterGoal, SupportingAction, KeyTask, HaradaChart)
- [ ] Export/import functionality working
- [ ] Responsive mobile layout
- [ ] Print styles added
- [ ] All features tested
- [ ] README documentation complete
- [ ] Production build successful

## Success Criteria

✅ User can create and edit a Harada chart
✅ All cells (1 goal + 4 tasks + 16 actions) are editable
✅ Changes persist across browser sessions
✅ Export/import works correctly
✅ Responsive on mobile devices
✅ Clean TypeScript build with no errors
✅ Print-friendly output
