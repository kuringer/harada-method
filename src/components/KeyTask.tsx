// src/components/KeyTask.tsx
import { useState } from 'react';
import { KeyTask as KeyTaskType } from '../types/harada';
import { SupportingAction } from './SupportingAction';

interface KeyTaskProps {
  task: KeyTaskType;
  editingCell: string | null;
  onEditCell: (cellId: string | null) => void;
  onUpdateTask: (text: string) => void;
  onUpdateAction: (actionIndex: number, text: string) => void;
  isMiniGrid?: boolean;
}

// Color schemes for different task positions
const taskColors = {
  'top': { bg: 'from-purple-300 to-purple-400', border: 'border-purple-600', ring: 'ring-purple-400' },
  'top-right': { bg: 'from-pink-300 to-pink-400', border: 'border-pink-600', ring: 'ring-pink-400' },
  'right': { bg: 'from-red-300 to-red-400', border: 'border-red-600', ring: 'ring-red-400' },
  'bottom-right': { bg: 'from-orange-300 to-orange-400', border: 'border-orange-600', ring: 'ring-orange-400' },
  'bottom': { bg: 'from-yellow-300 to-yellow-400', border: 'border-yellow-600', ring: 'ring-yellow-400' },
  'bottom-left': { bg: 'from-lime-300 to-lime-400', border: 'border-lime-600', ring: 'ring-lime-400' },
  'left': { bg: 'from-green-300 to-green-400', border: 'border-green-600', ring: 'ring-green-400' },
  'top-left': { bg: 'from-cyan-300 to-cyan-400', border: 'border-cyan-600', ring: 'ring-cyan-400' },
};

export function KeyTask({
  task,
  editingCell,
  onEditCell,
  onUpdateTask,
  onUpdateAction,
  isMiniGrid = false,
}: KeyTaskProps) {
  const [localText, setLocalText] = useState(task.text);

  const taskCellId = `task-${task.position}`;
  const isEditingTask = editingCell === taskCellId;
  const colors = taskColors[task.position];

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

  if (isMiniGrid) {
    // Render as 3x3 mini-grid
    return (
      <>
        {/* Center cell: Key Task */}
        <div className="col-start-2 row-start-2 flex items-center justify-center">
          <div
            className={`
              w-full h-full flex items-center justify-center p-2
              border-[5px] rounded-[16px] transition-all cursor-pointer
              bg-gradient-to-br ${colors.bg}
              ${isEditingTask ? `${colors.border} ring-4 ${colors.ring} scale-105` : `${colors.border} hover:scale-105`}
            `}
            onClick={!isEditingTask ? () => onEditCell(taskCellId) : undefined}
            style={{
              boxShadow: '0 6px 0 rgba(0,0,0,0.9), 0 8px 25px rgba(0,0,0,0.3)',
            }}
          >
            {isEditingTask ? (
              <input
                type="text"
                value={localText}
                onChange={(e) => setLocalText(e.target.value)}
                onBlur={handleTaskBlur}
                onKeyDown={handleTaskKeyDown}
                placeholder="TASK!"
                className="w-full text-xs font-bold text-center bg-transparent border-none outline-none uppercase"
                style={{
                  fontFamily: 'Lilita One, cursive',
                  textShadow: '1px 1px 0px rgba(0,0,0,0.2)',
                }}
                autoFocus
              />
            ) : (
              <div
                className="text-xs font-bold text-center uppercase line-clamp-2"
                style={{
                  fontFamily: 'Lilita One, cursive',
                  textShadow: '2px 2px 0px rgba(0,0,0,0.3)',
                  color: '#1F2937',
                }}
              >
                {task.text || (
                  <span className="text-gray-700 text-[10px] normal-case">Add Task</span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Supporting Actions: 8 surrounding cells */}
        {task.supportingActions.map((action, index) => {
          // Position mapping for 3x3 grid (excluding center)
          // 0=top-left, 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left
          const positions = [
            { col: 1, row: 1 }, // top-left
            { col: 2, row: 1 }, // top
            { col: 3, row: 1 }, // top-right
            { col: 3, row: 2 }, // right
            { col: 3, row: 3 }, // bottom-right
            { col: 2, row: 3 }, // bottom
            { col: 1, row: 3 }, // bottom-left
            { col: 1, row: 2 }, // left
          ];

          const pos = positions[index];

          return (
            <div
              key={action.id}
              className={`col-start-${pos.col} row-start-${pos.row}`}
              style={{ gridColumnStart: pos.col, gridRowStart: pos.row }}
            >
              <SupportingAction
                action={action}
                index={index}
                isEditing={editingCell === `action-${task.position}-${index}`}
                onEdit={() => onEditCell(`action-${task.position}-${index}`)}
                onBlur={() => onEditCell(null)}
                onUpdate={(text) => onUpdateAction(index, text)}
              />
            </div>
          );
        })}
      </>
    );
  }

  // Legacy list view (not used in new design)
  return (
    <div className="space-y-3">
      {/* Key Task Header */}
      <div
        className={`
          p-4 border-5 rounded-lg transition-all cursor-pointer bg-gradient-to-br ${colors.bg}
          ${isEditingTask ? `${colors.border} ring-4 ${colors.ring}` : `${colors.border}`}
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
