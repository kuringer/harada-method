// src/components/CenterGoal.tsx
import { useState } from 'react';
import { Goal } from '../types/harada';

interface CenterGoalProps {
  goal: Goal;
  isEditing: boolean;
  onEdit: () => void;
  onBlur: () => void;
  onUpdate: (text: string, description?: string) => void;
}

export function CenterGoal({ goal, isEditing, onEdit, onBlur, onUpdate }: CenterGoalProps) {
  const [localText, setLocalText] = useState(goal.text);

  const handleBlur = () => {
    onUpdate(localText);
    onBlur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === 'Escape') {
      setLocalText(goal.text);
      onBlur();
    }
  };

  return (
    <div
      className={`
        w-full h-full flex items-center justify-center p-4
        transition-all cursor-pointer
        ${isEditing
          ? 'pixel-cell-editing'
          : 'pixel-cell'
        }
      `}
      onClick={!isEditing ? onEdit : undefined}
      style={{
        background: isEditing ? 'var(--pixel-gold)' : '#ffd83d',
        border: '4px solid var(--pixel-black)',
        boxShadow: isEditing
          ? 'inset -3px -3px 0 rgba(0,0,0,0.2), inset 3px 3px 0 rgba(255,255,255,0.6), 0 0 0 4px var(--pixel-black)'
          : 'inset -2px -2px 0 rgba(0,0,0,0.1), inset 2px 2px 0 rgba(255,255,255,0.5)',
      }}
    >
      {isEditing ? (
        <textarea
          value={localText}
          onChange={(e) => setLocalText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="YOUR ULTIMATE GOAL"
          className="w-full text-center bg-transparent border-none outline-none resize-none uppercase"
          style={{
            fontFamily: 'Press Start 2P, cursive',
            fontSize: '20px',
            lineHeight: '1.6',
            textShadow: '2px 2px 0px rgba(0,0,0,0.3)',
            color: '#000',
          }}
          autoFocus
          rows={3}
        />
      ) : (
        <div
          className="text-center uppercase min-h-[80px] flex items-center justify-center px-2"
          style={{
            fontFamily: 'Press Start 2P, cursive',
            fontSize: '20px',
            lineHeight: '1.6',
            textShadow: '2px 2px 0px rgba(0,0,0,0.3)',
            color: '#000',
          }}
        >
          {goal.text || (
            <span className="normal-case" style={{ fontSize: '14px', opacity: 0.6 }}>Click to set goal</span>
          )}
        </div>
      )}
    </div>
  );
}
