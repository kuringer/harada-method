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
