// src/hooks/useHaradaChart.ts
import { useState, useCallback, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { HaradaChart, TaskPosition } from '../types/harada';
import { createDefaultChart } from '../utils/defaultChart';

export function useHaradaChart() {
  const [chart, setChart] = useLocalStorage<HaradaChart>(
    'harada-chart',
    createDefaultChart()
  );

  const [editingCell, setEditingCell] = useState<string | null>(null);

  // Validate and migrate old data (4 tasks) to new format (8 tasks)
  useEffect(() => {
    if (chart.keyTasks.length !== 8) {
      console.log('Migrating old chart data to 8-task format...');
      setChart(createDefaultChart());
    }
  }, []);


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
      ) as [typeof prev.keyTasks[0], typeof prev.keyTasks[1], typeof prev.keyTasks[2], typeof prev.keyTasks[3], typeof prev.keyTasks[4], typeof prev.keyTasks[5], typeof prev.keyTasks[6], typeof prev.keyTasks[7]],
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
                ) as [typeof task.supportingActions[0], typeof task.supportingActions[1], typeof task.supportingActions[2], typeof task.supportingActions[3], typeof task.supportingActions[4], typeof task.supportingActions[5], typeof task.supportingActions[6], typeof task.supportingActions[7]],
              }
            : task
        ) as [typeof prev.keyTasks[0], typeof prev.keyTasks[1], typeof prev.keyTasks[2], typeof prev.keyTasks[3], typeof prev.keyTasks[4], typeof prev.keyTasks[5], typeof prev.keyTasks[6], typeof prev.keyTasks[7]],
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
