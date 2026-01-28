import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface BottomNavProps {
  transparent?: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ transparent = false }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  
  const activeColor = "text-primary-ios";
  const inactiveColor = "text-text-secondary-light dark:text-text-secondary-dark";

  // Base classes (Mobile)
  const mobileClasses = `fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[92%] max-w-md h-16 px-2 flex justify-between items-center rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border backdrop-blur-xl z-50 transition-all duration-300`;
  
  // Conditional mobile styles
  const mobileStyleClasses = transparent 
    ? "bg-white/90 dark:bg-black/80 border-white/20 dark:border-white/10"
    : "bg-white dark:bg-[#1E1E1E] bg-opacity-90 dark:bg-opacity-90 border-white/20 dark:border-white/5";

  // Desktop Sidebar Overrides (md: prefix)
  // Resets mobile fixed positioning and transforms
  // Sets fixed left sidebar layout
  const desktopClasses = `
    md:translate-x-0 md:left-0 md:bottom-0 md:top-0 
    md:w-24 md:h-screen md:max-w-none md:rounded-none md:shadow-none 
    md:flex-col md:justify-start md:pt-8 md:gap-4 md:border-r md:border-gray-200 md:dark:border-gray-800 
    md:bg-surface-light md:dark:bg-surface-dark md:bg-opacity-100
  `;

  return (
    <div className={`${mobileClasses} ${mobileStyleClasses} ${desktopClasses}`}>
      {/* Desktop Logo */}
      <div className="hidden md:flex flex-col items-center justify-center mb-6 w-full">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-pink-100 dark:from-indigo-900/30 dark:to-pink-900/30 rounded-xl flex items-center justify-center shadow-sm cursor-pointer hover:scale-105 transition-transform" onClick={() => navigate('/')}>
             <span className="text-2xl">🌸</span>
        </div>
      </div>

      <NavButton 
        icon="call" 
        label="Calls" 
        active={isActive('/calls')} 
        onClick={() => navigate('/calls')} 
        activeColor={activeColor}
        inactiveColor={inactiveColor}
      />
      <NavButton 
        icon="chat_bubble" 
        label="Message" 
        active={isActive('/messages')} 
        onClick={() => navigate('/messages')}
        activeColor={activeColor}
        inactiveColor={inactiveColor}
      />
      <NavButton 
        icon="face" 
        label="Feeds" 
        active={isActive('/feeds')} 
        onClick={() => navigate('/feeds')}
        activeColor={activeColor}
        inactiveColor={inactiveColor}
      />
      <NavButton 
        icon="videocam" 
        label="Shorts" 
        active={isActive('/shorts')} 
        onClick={() => navigate('/shorts')}
        activeColor={activeColor}
        inactiveColor={inactiveColor}
      />
      <NavButton 
        icon="account_balance_wallet" 
        label="Wallet" 
        active={isActive('/wallet')} 
        onClick={() => navigate('/wallet')}
        activeColor={activeColor}
        inactiveColor={inactiveColor}
        notification
      />
      
      {/* Desktop Profile / Settings Placeholder at bottom */}
      <div className="hidden md:flex flex-1 flex-col justify-end w-full items-center pb-8">
         <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-primary-ios hover:text-white transition-colors flex items-center justify-center text-text-secondary-light dark:text-text-secondary-dark">
            <span className="material-symbols-rounded">settings</span>
         </button>
      </div>
    </div>
  );
};

interface NavButtonProps {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
  notification?: boolean;
  activeColor: string;
  inactiveColor: string;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, active, onClick, notification, activeColor, inactiveColor }) => {
  return (
    <button 
      onClick={onClick} 
      className={`flex-1 md:flex-none md:w-full md:h-auto md:py-3 flex flex-col items-center justify-center h-14 space-y-0.5 group relative rounded-xl md:hover:bg-gray-50 md:dark:hover:bg-white/5 transition-all active:scale-95`}
    >
      <div className="relative">
        <span 
            className={`material-symbols-rounded text-2xl transition-all duration-300 ${active ? activeColor + ' animate-heart-beat' : inactiveColor} group-hover:text-primary-ios`}
            style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
        >
          {icon}
        </span>
        {notification && !active && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-destructive rounded-full border border-white dark:border-[#1E1E1E]"></span>
        )}
      </div>
      <span className={`text-[10px] font-medium transition-colors ${active ? activeColor : inactiveColor} group-hover:text-primary-ios`}>
        {label}
      </span>
      {active && (
        <span className="absolute -bottom-1 w-1 h-1 bg-primary-ios rounded-full md:hidden"></span>
      )}
      {/* Desktop Active Indicator (Side Border) */}
      {active && (
         <span className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-primary-ios rounded-r-full"></span>
      )}
    </button>
  );
};

export default BottomNav;