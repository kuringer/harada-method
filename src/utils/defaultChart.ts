// src/utils/defaultChart.ts
// Authentic Harada Method: 9x9 grid (81 boxes)
import { HaradaChart, KeyTask, Action, TaskPosition } from '../types/harada';
import { v4 as uuidv4 } from 'uuid';

const createEmptyAction = (): Action => ({
  id: uuidv4(),
  text: '',
  completed: false,
});

// Create 8 supporting actions for each task (authentic Harada Method)
const createEmptyKeyTask = (position: TaskPosition): KeyTask => ({
  id: uuidv4(),
  text: '',
  position,
  supportingActions: [
    createEmptyAction(),
    createEmptyAction(),
    createEmptyAction(),
    createEmptyAction(),
    createEmptyAction(),
    createEmptyAction(),
    createEmptyAction(),
    createEmptyAction(),
  ],
});

// Create authentic 9x9 Harada chart: 1 center + 8 tasks + 64 actions = 81 boxes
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
      createEmptyKeyTask('top-right'),
      createEmptyKeyTask('right'),
      createEmptyKeyTask('bottom-right'),
      createEmptyKeyTask('bottom'),
      createEmptyKeyTask('bottom-left'),
      createEmptyKeyTask('left'),
      createEmptyKeyTask('top-left'),
    ],
  };
};
