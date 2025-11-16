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
