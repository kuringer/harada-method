// src/utils/storage.ts
import { HaradaChart } from '../types/harada';

const STORAGE_KEY = 'harada-chart';

/**
 * Validates that an object conforms to the HaradaChart structure
 */
const validateHaradaChart = (data: unknown): data is HaradaChart => {
  if (!data || typeof data !== 'object') return false;

  const chart = data as Partial<HaradaChart>;

  // Check required fields
  if (!chart.id || typeof chart.id !== 'string') return false;
  if (!chart.createdAt || typeof chart.createdAt !== 'string') return false;
  if (!chart.updatedAt || typeof chart.updatedAt !== 'string') return false;

  // Validate centerGoal
  if (!chart.centerGoal || typeof chart.centerGoal !== 'object') return false;
  if (typeof chart.centerGoal.text !== 'string') return false;

  // Validate keyTasks is an array of exactly 4 items
  if (!Array.isArray(chart.keyTasks) || chart.keyTasks.length !== 4) return false;

  // Validate each KeyTask
  for (const task of chart.keyTasks) {
    if (!task || typeof task !== 'object') return false;
    if (!task.id || typeof task.id !== 'string') return false;
    if (typeof task.text !== 'string') return false;
    if (!['top', 'right', 'bottom', 'left'].includes(task.position)) return false;

    // Validate supportingActions is an array of exactly 4 items
    if (!Array.isArray(task.supportingActions) || task.supportingActions.length !== 4) return false;

    // Validate each Action
    for (const action of task.supportingActions) {
      if (!action || typeof action !== 'object') return false;
      if (!action.id || typeof action.id !== 'string') return false;
      if (typeof action.text !== 'string') return false;
    }
  }

  return true;
};

export const loadChart = (): HaradaChart | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored);

    // Validate the parsed data
    if (!validateHaradaChart(parsed)) {
      console.error('Invalid chart data structure in localStorage');
      return null;
    }

    return parsed;
  } catch (error) {
    console.error('Failed to load chart from localStorage:', error);
    return null;
  }
};

export const saveChart = (chart: HaradaChart): boolean => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chart));
    return true;
  } catch (error) {
    console.error('Failed to save chart to localStorage:', error);
    return false;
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

  // Append to DOM, click, and remove to prevent memory leak
  document.body.appendChild(linkElement);
  linkElement.click();
  document.body.removeChild(linkElement);
};

export const importChart = (file: File): Promise<HaradaChart> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);

        // Validate the parsed data
        if (!validateHaradaChart(parsed)) {
          reject(new Error('Invalid chart data structure'));
          return;
        }

        resolve(parsed);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};
