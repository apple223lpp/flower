import React from 'react';

interface StatusBarProps {
  variant?: 'light' | 'dark';
}

const StatusBar: React.FC<StatusBarProps> = ({ variant = 'dark' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-text-light dark:text-text-dark';

  return (
    <div className={`flex justify-between items-center px-6 pt-5 pb-2 text-[15px] font-semibold tracking-wide z-50 relative ${textColor}`}>
      <div>9:41</div>
      <div className="flex items-center space-x-2 text-sm">
        <span className="material-icons-round text-[18px]">signal_cellular_alt</span>
        <span className="material-icons-round text-[18px]">wifi</span>
        <span className="material-icons-round text-[18px] rotate-90">battery_full</span>
      </div>
    </div>
  );
};

export default StatusBar;