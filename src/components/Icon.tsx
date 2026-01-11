import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  onClick?: () => void;
}

export const Icon: React.FC<IconProps> = ({ name, className = '', filled = false, onClick }) => {
  return (
    <span 
      className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className} select-none`}
      onClick={onClick}
    >
      {name}
    </span>
  );
};