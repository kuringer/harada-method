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

      {/* Mobile Instructions */}
      <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg lg:hidden">
        <p className="text-sm text-blue-800">
          <strong>Mobile view:</strong> Your chart is displayed vertically.
          Tap any cell to edit.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="mb-6 flex gap-3 justify-center no-print">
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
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
