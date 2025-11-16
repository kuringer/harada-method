// src/components/KeyTask.tsx
import { useState } from 'react';
import { KeyTask as KeyTaskType, TaskPosition } from '../types/harada';
import { SupportingAction } from './SupportingAction';

interface KeyTaskProps {
  task: KeyTaskType;
  editingCell: string | null;
  onEditCell: (cellId: string | null) => void;
  onUpdateTask: (text: string) => void;
  onUpdateAction: (actionIndex: number, text: string) => void;
}

export function KeyTask({
  task,
  editingCell,
  onEditCell,
  onUpdateTask,
  onUpdateAction,
}: KeyTaskProps) {
  const [localText, setLocalText] = useState(task.text);

  const taskCellId = `task-${task.position}`;
  const isEditingTask = editingCell === taskCellId;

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

  return (
    <div className="space-y-3">
      {/* Key Task Header */}
      <div
        className={`
          p-4 border-2 rounded-lg transition-all cursor-pointer
          ${isEditingTask
            ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-300'
            : 'border-gray-400 bg-gray-100 hover:bg-gray-200'
          }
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
