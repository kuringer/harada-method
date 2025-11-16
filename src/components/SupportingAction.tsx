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
        border-[4px] rounded-[12px] transition-all cursor-pointer
        ${isEditing
          ? 'border-blue-500 bg-gradient-to-br from-blue-100 to-cyan-100 ring-2 ring-blue-300 scale-105'
          : 'border-black bg-white hover:scale-105 hover:bg-gradient-to-br hover:from-gray-50 hover:to-blue-50'
        }
      `}
      onClick={!isEditing ? onEdit : undefined}
      style={{
        boxShadow: isEditing
          ? '0 4px 0 rgba(0,0,0,0.9), 0 6px 20px rgba(0,0,0,0.3)'
          : '0 3px 0 rgba(0,0,0,0.9), 0 5px 15px rgba(0,0,0,0.2)',
      }}
    >
      {isEditing ? (
        <input
          type="text"
          value={localText}
          onChange={(e) => setLocalText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="GO!"
          className="w-full text-[10px] font-bold text-center bg-transparent border-none outline-none uppercase px-1"
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: '700',
            textShadow: '1px 1px 0px rgba(0,0,0,0.1)',
          }}
          autoFocus
        />
      ) : (
        <div
          className="text-[10px] font-bold text-center uppercase line-clamp-2 px-1"
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: '700',
            textShadow: '1px 1px 0px rgba(0,0,0,0.15)',
            color: '#374151',
          }}
        >
          {action.text || (
            <span className="text-gray-400 text-[8px] normal-case italic">Add</span>
          )}
        </div>
      )}
    </div>
  );
}
