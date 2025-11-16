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

// Minecraft block textures for different task positions
const taskTextures = {
  'top': { texture: 'pixel-texture-grass', bg: '#7cbd56' },
  'top-right': { texture: 'pixel-texture-wood', bg: '#9c7546' },
  'right': { texture: 'pixel-texture-stone', bg: '#7a7a7a' },
  'bottom-right': { texture: '', bg: '#a87a4e' }, // dirt - solid color
  'bottom': { texture: 'pixel-texture-diamond', bg: '#5dcfea' },
  'bottom-left': { texture: '', bg: '#17dd62' }, // emerald - solid color
  'left': { texture: '', bg: '#2450a4' }, // lapis - solid color
  'top-left': { texture: '', bg: '#ff0000' }, // redstone - solid color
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
  const texture = taskTextures[task.position];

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
              w-full h-full flex items-center justify-center p-1.5
              transition-all cursor-pointer
              ${texture.texture}
              ${isEditingTask ? 'pixel-cell-editing' : 'pixel-cell'}
            `}
            onClick={!isEditingTask ? () => onEditCell(taskCellId) : undefined}
            style={{
              background: isEditingTask ? 'var(--pixel-gold)' : texture.bg,
              border: '3px solid var(--pixel-black)',
              boxShadow: isEditingTask
                ? 'inset -3px -3px 0 rgba(0,0,0,0.2), inset 3px 3px 0 rgba(255,255,255,0.6), 0 0 0 3px var(--pixel-black)'
                : 'inset -2px -2px 0 rgba(0,0,0,0.1), inset 2px 2px 0 rgba(255,255,255,0.5)',
            }}
          >
            {isEditingTask ? (
              <input
                type="text"
                value={localText}
                onChange={(e) => setLocalText(e.target.value)}
                onBlur={handleTaskBlur}
                onKeyDown={handleTaskKeyDown}
                placeholder="TASK"
                className="w-full text-center bg-transparent border-none outline-none uppercase"
                style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: '14px',
                  textShadow: '1px 1px 0px rgba(0,0,0,0.2)',
                  color: '#000',
                }}
                autoFocus
              />
            ) : (
              <div
                className="text-center uppercase line-clamp-2 px-1"
                style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: '14px',
                  textShadow: '1px 1px 0px rgba(0,0,0,0.2)',
                  color: '#000',
                }}
              >
                {task.text || (
                  <span className="normal-case" style={{ fontSize: '12px', opacity: 0.6 }}>Add Task</span>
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
          p-4 transition-all cursor-pointer ${texture.texture}
          ${isEditingTask ? 'pixel-cell-editing' : 'pixel-cell'}
        `}
        onClick={!isEditingTask ? () => onEditCell(taskCellId) : undefined}
        style={{
          background: isEditingTask ? 'var(--pixel-gold)' : texture.bg,
          border: '3px solid var(--pixel-black)',
        }}
      >
        {isEditingTask ? (
          <input
            type="text"
            value={localText}
            onChange={(e) => setLocalText(e.target.value)}
            onBlur={handleTaskBlur}
            onKeyDown={handleTaskKeyDown}
            placeholder="Enter key task"
            className="w-full bg-transparent border-none outline-none uppercase"
            style={{
              fontFamily: 'VT323, monospace',
              fontSize: '18px',
              color: '#000',
            }}
            autoFocus
          />
        ) : (
          <div className="uppercase" style={{
            fontFamily: 'VT323, monospace',
            fontSize: '18px',
            color: '#000',
          }}>
            {task.text || (
              <span className="normal-case" style={{ opacity: 0.6 }}>Click to add key task</span>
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
