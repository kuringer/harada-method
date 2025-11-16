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
        p-6 border-4 rounded-lg transition-all cursor-pointer
        ${isEditing
          ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-300'
          : 'border-blue-400 bg-blue-100 hover:bg-blue-200'
        }
      `}
      onClick={!isEditing ? onEdit : undefined}
    >
      {isEditing ? (
        <textarea
          value={localText}
          onChange={(e) => setLocalText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="Enter your long-term goal..."
          className="w-full text-2xl font-bold text-center bg-transparent border-none outline-none resize-none"
          autoFocus
          rows={3}
        />
      ) : (
        <div className="text-2xl font-bold text-center text-gray-800 min-h-[3rem]">
          {goal.text || (
            <span className="text-gray-400 italic">Click to set your goal</span>
          )}
        </div>
      )}
    </div>
  );
}
