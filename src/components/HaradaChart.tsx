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

  // Get all 8 tasks in their proper positions
  const topTask = chart.keyTasks.find((t) => t.position === 'top')!;
  const topRightTask = chart.keyTasks.find((t) => t.position === 'top-right')!;
  const rightTask = chart.keyTasks.find((t) => t.position === 'right')!;
  const bottomRightTask = chart.keyTasks.find((t) => t.position === 'bottom-right')!;
  const bottomTask = chart.keyTasks.find((t) => t.position === 'bottom')!;
  const bottomLeftTask = chart.keyTasks.find((t) => t.position === 'bottom-left')!;
  const leftTask = chart.keyTasks.find((t) => t.position === 'left')!;
  const topLeftTask = chart.keyTasks.find((t) => t.position === 'top-left')!;

  return (
    <div className="min-h-screen py-8 px-4">
      {/* Minecraft-Inspired Header */}
      <div className="mb-8 text-center">
        <h1 className="text-5xl text-white mb-3" style={{ fontFamily: 'Press Start 2P, cursive', textShadow: '4px 4px 0px rgba(0,0,0,0.5)' }}>
          HARADA METHOD
        </h1>
        <p className="text-xl text-white" style={{ fontFamily: 'VT323, monospace', fontSize: '28px', textShadow: '2px 2px 0px rgba(0,0,0,0.5)' }}>
          BUILD YOUR SUCCESS
        </p>
      </div>

      {/* Pixel Art Action Buttons */}
      <div className="mb-8 flex gap-4 justify-center no-print flex-wrap">
        <button
          onClick={handleExport}
          className="btn-pixel"
          style={{ background: '#5dcfea' }}
        >
          EXPORT
        </button>
        <label className="btn-pixel" style={{ background: '#17dd62' }}>
          IMPORT
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </label>
        <button
          onClick={handleReset}
          className="btn-pixel"
          style={{ background: '#ff0000' }}
        >
          RESET
        </button>
      </div>

      {/* Authentic 9x9 Grid Container */}
      <div className="max-w-[1400px] mx-auto">
        <div className="pixel-box pixel-grid-overlay p-8" style={{ background: 'white' }}>
          {/* 9x9 Grid */}
          <div className="grid grid-cols-9 gap-3 aspect-square max-h-[90vh]">
            {/* Row 1: Top-Left Mini-Grid */}
            <div className="col-span-3 row-span-3 grid grid-cols-3 gap-2">
              <KeyTask
                task={topLeftTask}
                editingCell={editingCell}
                onEditCell={setEditingCell}
                onUpdateTask={(text) => updateKeyTask('top-left', text)}
                onUpdateAction={(idx, text) => updateAction('top-left', idx, text)}
                isMiniGrid
              />
            </div>

            {/* Row 1: Top Mini-Grid */}
            <div className="col-span-3 row-span-3 grid grid-cols-3 gap-2">
              <KeyTask
                task={topTask}
                editingCell={editingCell}
                onEditCell={setEditingCell}
                onUpdateTask={(text) => updateKeyTask('top', text)}
                onUpdateAction={(idx, text) => updateAction('top', idx, text)}
                isMiniGrid
              />
            </div>

            {/* Row 1: Top-Right Mini-Grid */}
            <div className="col-span-3 row-span-3 grid grid-cols-3 gap-2">
              <KeyTask
                task={topRightTask}
                editingCell={editingCell}
                onEditCell={setEditingCell}
                onUpdateTask={(text) => updateKeyTask('top-right', text)}
                onUpdateAction={(idx, text) => updateAction('top-right', idx, text)}
                isMiniGrid
              />
            </div>

            {/* Row 2: Left Mini-Grid */}
            <div className="col-span-3 row-span-3 grid grid-cols-3 gap-2">
              <KeyTask
                task={leftTask}
                editingCell={editingCell}
                onEditCell={setEditingCell}
                onUpdateTask={(text) => updateKeyTask('left', text)}
                onUpdateAction={(idx, text) => updateAction('left', idx, text)}
                isMiniGrid
              />
            </div>

            {/* Row 2: Center Goal */}
            <div className="col-span-3 row-span-3 flex items-center justify-center">
              <CenterGoal
                goal={chart.centerGoal}
                isEditing={editingCell === 'center-goal'}
                onEdit={() => setEditingCell('center-goal')}
                onBlur={() => setEditingCell(null)}
                onUpdate={(text) => updateCenterGoal(text)}
              />
            </div>

            {/* Row 2: Right Mini-Grid */}
            <div className="col-span-3 row-span-3 grid grid-cols-3 gap-2">
              <KeyTask
                task={rightTask}
                editingCell={editingCell}
                onEditCell={setEditingCell}
                onUpdateTask={(text) => updateKeyTask('right', text)}
                onUpdateAction={(idx, text) => updateAction('right', idx, text)}
                isMiniGrid
              />
            </div>

            {/* Row 3: Bottom-Left Mini-Grid */}
            <div className="col-span-3 row-span-3 grid grid-cols-3 gap-2">
              <KeyTask
                task={bottomLeftTask}
                editingCell={editingCell}
                onEditCell={setEditingCell}
                onUpdateTask={(text) => updateKeyTask('bottom-left', text)}
                onUpdateAction={(idx, text) => updateAction('bottom-left', idx, text)}
                isMiniGrid
              />
            </div>

            {/* Row 3: Bottom Mini-Grid */}
            <div className="col-span-3 row-span-3 grid grid-cols-3 gap-2">
              <KeyTask
                task={bottomTask}
                editingCell={editingCell}
                onEditCell={setEditingCell}
                onUpdateTask={(text) => updateKeyTask('bottom', text)}
                onUpdateAction={(idx, text) => updateAction('bottom', idx, text)}
                isMiniGrid
              />
            </div>

            {/* Row 3: Bottom-Right Mini-Grid */}
            <div className="col-span-3 row-span-3 grid grid-cols-3 gap-2">
              <KeyTask
                task={bottomRightTask}
                editingCell={editingCell}
                onEditCell={setEditingCell}
                onUpdateTask={(text) => updateKeyTask('bottom-right', text)}
                onUpdateAction={(idx, text) => updateAction('bottom-right', idx, text)}
                isMiniGrid
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pixel Art Footer */}
      <div className="mt-8 text-center text-white" style={{ fontFamily: 'VT323, monospace', fontSize: '20px', textShadow: '2px 2px 0px rgba(0,0,0,0.5)' }}>
        <p>LAST SAVED: {new Date(chart.updatedAt).toLocaleString()}</p>
        <p className="mt-2 opacity-90">AUTO-SAVES TO YOUR BROWSER</p>
      </div>
    </div>
  );
}
