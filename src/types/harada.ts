// src/types/harada.ts
// Authentic Harada Method: 9x9 grid (81 boxes)
export type TaskPosition = 'top' | 'top-right' | 'right' | 'bottom-right' | 'bottom' | 'bottom-left' | 'left' | 'top-left';

export interface Action {
  id: string;
  text: string;
  completed?: boolean;
}

// Each KeyTask has 8 supporting actions (authentic Harada Method)
export interface KeyTask {
  id: string;
  text: string;
  position: TaskPosition;
  supportingActions: [Action, Action, Action, Action, Action, Action, Action, Action];
}

export interface Goal {
  text: string;
  description?: string;
}

// Authentic Harada Method: 1 center goal + 8 key tasks + 64 actions = 81 boxes
export interface HaradaChart {
  id: string;
  createdAt: string;
  updatedAt: string;
  centerGoal: Goal;
  keyTasks: [KeyTask, KeyTask, KeyTask, KeyTask, KeyTask, KeyTask, KeyTask, KeyTask];
}
