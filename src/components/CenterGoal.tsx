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
        border-[6px] rounded-[24px] transition-all cursor-pointer
        ${isEditing
          ? 'border-yellow-400 bg-gradient-to-br from-yellow-100 to-amber-200 ring-4 ring-yellow-300 shadow-2xl scale-105'
          : 'border-black bg-gradient-to-br from-yellow-300 via-amber-300 to-orange-300 hover:scale-105 hover:shadow-2xl'
        }
      `}
      onClick={!isEditing ? onEdit : undefined}
      style={{
        boxShadow: isEditing
          ? '0 10px 0 rgba(0,0,0,0.9), 0 15px 40px rgba(0,0,0,0.4)'
          : '0 8px 0 rgba(0,0,0,0.9), 0 12px 35px rgba(0,0,0,0.3)',
      }}
    >
      {isEditing ? (
        <textarea
          value={localText}
          onChange={(e) => setLocalText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="YOUR ULTIMATE GOAL!"
          className="w-full text-xl font-bold text-center bg-transparent border-none outline-none resize-none uppercase"
          style={{
            fontFamily: 'Lilita One, cursive',
            textShadow: '2px 2px 0px rgba(0,0,0,0.2)',
          }}
          autoFocus
          rows={3}
        />
      ) : (
        <div
          className="text-xl font-bold text-center uppercase min-h-[3rem] flex items-center justify-center"
          style={{
            fontFamily: 'Lilita One, cursive',
            textShadow: '3px 3px 0px rgba(0,0,0,0.3), -1px -1px 0px rgba(255,255,255,0.5)',
            color: '#1F2937',
          }}
        >
          {goal.text || (
            <span className="text-gray-600 italic normal-case text-base">CLICK TO SET GOAL!</span>
          )}
        </div>
      )}
    </div>
  );
}
