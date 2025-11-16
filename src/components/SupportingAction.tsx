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
        p-3 border rounded transition-all cursor-pointer
        ${isEditing
          ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-300'
          : 'border-gray-200 bg-white hover:bg-gray-50'
        }
      `}
      onClick={!isEditing ? onEdit : undefined}
    >
      <div className="flex items-start gap-2">
        <span className="text-xs text-gray-500 font-mono mt-1">{index + 1}.</span>
        {isEditing ? (
          <input
            type="text"
            value={localText}
            onChange={(e) => setLocalText(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            placeholder="Enter supporting action..."
            className="flex-1 bg-transparent border-none outline-none text-sm"
            autoFocus
          />
        ) : (
          <div className="flex-1 text-sm text-gray-700">
            {action.text || (
              <span className="text-gray-400 italic">Click to add action</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
