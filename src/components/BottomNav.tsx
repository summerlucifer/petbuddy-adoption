import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Icon } from './Icon';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;
  
  // Simple check for Home being active on root
  const isHome = currentPath === '/';

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto h-[70px] bg-white/95 backdrop-blur-lg border-t border-gray-100 flex items-center justify-around px-4 z-20 pb-2">
      <button 
        onClick={() => navigate('/')}
        className={`flex flex-col items-center justify-center ${isHome ? 'text-primary-green' : 'text-[#618968]'}`}
      >
        <Icon name="home" filled={isHome} className="text-[28px]" />
        <span className={`text-[10px] font-bold mt-0.5`}>首页</span>
      </button>
      <button className="flex flex-col items-center justify-center text-[#618968]">
        <Icon name="favorite" className="text-[28px]" />
        <span className="text-[10px] font-medium mt-0.5">收藏</span>
      </button>
      <button 
        onClick={() => navigate('/messages')}
        className={`flex flex-col items-center justify-center ${isActive('/messages') ? 'text-primary-green' : 'text-[#618968]'}`}
      >
        <Icon name="chat_bubble" filled={isActive('/messages')} className="text-[28px]" />
        <span className="text-[10px] font-medium mt-0.5">消息</span>
      </button>
      <button className="flex flex-col items-center justify-center text-[#618968]">
        <Icon name="settings" className="text-[28px]" />
        <span className="text-[10px] font-medium mt-0.5">设置</span>
      </button>
    </nav>
  );
};