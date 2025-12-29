
import React from 'react';

interface BrowserFrameProps {
  children: React.ReactNode;
  onClose?: () => void;
  onMinimize?: () => void;
  onFullScreen?: () => void;
  isFullScreen?: boolean;
}

const BrowserFrame: React.FC<BrowserFrameProps> = ({ 
  children, 
  onClose, 
  onMinimize, 
  onFullScreen, 
  isFullScreen = false 
}) => {
  return (
    <div className={`transition-all duration-700 ease-in-out flex flex-col overflow-hidden relative ${
      isFullScreen 
        ? "fixed inset-0 w-full h-full z-[100] rounded-none border-none shadow-none" 
        : "w-full max-w-[1300px] mx-auto shadow-3xl rounded-2xl border border-white/10 h-[75vh] lg:h-[80vh] glass"
    }`}>
      {/* Browser Header Bar */}
      <div className={`bg-[#1a1a1a]/90 backdrop-blur-3xl px-5 py-4 flex items-center border-b border-white/5 gap-3 shrink-0 z-[110] ${isFullScreen ? 'bg-black/90' : ''}`}>
        <div className="flex gap-2.5">
          <button 
            onClick={onClose}
            className="browser-dot bg-[#FF5F57] hover:brightness-125 transition-all active:scale-90 cursor-pointer shadow-lg shadow-red-500/20"
            title="Exit Workspace"
          ></button>
          <button 
            onClick={onMinimize}
            className="browser-dot bg-[#FFBD2E] hover:brightness-125 transition-all active:scale-90 cursor-pointer shadow-lg shadow-yellow-500/20"
            title="Minimize"
          ></button>
          <button 
            onClick={onFullScreen}
            className={`browser-dot hover:brightness-125 transition-all active:scale-90 cursor-pointer shadow-lg ${isFullScreen ? 'bg-[#FFBD2E] shadow-yellow-500/20' : 'bg-[#28C840] shadow-green-500/20'}`}
            title={isFullScreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          ></button>
        </div>
        <div className="ml-6 bg-white/5 px-4 py-1.5 rounded-full text-[8px] text-white/30 font-black tracking-[0.3em] uppercase flex-1 max-w-[320px] mx-auto text-center border border-white/5">
          {isFullScreen ? 'BINTANGFAISHAL // FULLSCREEN' : 'BINTANGFAISHAL.STUDIO'}
        </div>
        <div className="w-16 hidden md:block"></div>
      </div>
      
      {/* Viewport content */}
      <div className="flex-1 relative overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default BrowserFrame;
