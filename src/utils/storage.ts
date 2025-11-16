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
