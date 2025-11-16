// src/components/SupportingAction.tsx
import { useState } from 'react';
import { Action } from '../types/harada';

interface SupportingActionProps {
  action: Action;
  index: number;
  isEditing: boolean;
  onEdit: () => void;
  onBlur: () => void;
  onUpdate: (text: string) => void;
}

export function SupportingAction({
  action,
  index,
  isEditing,
  onEdit,
  onBlur,
  onUpdate,
}: SupportingActionProps) {
  const [localText, setLocalText] = useState(action.text);

  const handleBlur = () => {
    onUpdate(localText);
    onBlur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === 'Escape') {
      setLocalText(action.text);
      onBlur();
    }
  };

  return (
    <div
      className={`
        w-full h-full flex items-center justify-center p-1
        transition-all cursor-pointer
        ${isEditing ? 'pixel-cell-editing' : 'pixel-cell'}
      `}
      onClick={!isEditing ? onEdit : undefined}
      style={{
        background: isEditing ? 'var(--pixel-gold)' : 'white',
        border: '2px solid var(--pixel-black)',
        boxShadow: isEditing
          ? 'inset -2px -2px 0 rgba(0,0,0,0.2), inset 2px 2px 0 rgba(255,255,255,0.6), 0 0 0 2px var(--pixel-black)'
          : 'inset -1px -1px 0 rgba(0,0,0,0.1), inset 1px 1px 0 rgba(255,255,255,0.5)',
      }}
    >
      {isEditing ? (
        <input
          type="text"
          value={localText}
          onChange={(e) => setLocalText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="GO"
          className="w-full text-center bg-transparent border-none outline-none uppercase px-1"
          style={{
            fontFamily: 'VT323, monospace',
            fontSize: '12px',
            color: '#000',
          }}
          autoFocus
        />
      ) : (
        <div
          className="text-center uppercase line-clamp-2 px-1"
          style={{
            fontFamily: 'VT323, monospace',
            fontSize: '12px',
            color: '#000',
          }}
        >
          {action.text || (
            <span className="normal-case" style={{ fontSize: '12px', opacity: 0.5 }}>Add</span>
          )}
        </div>
      )}
    </div>
  );
}
