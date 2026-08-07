import React from 'react';
import { Shield, Sparkles, Zap } from 'lucide-react';

interface PageTransitionLoaderProps {
  isVisible: boolean;
  title?: string;
}

export const PageTransitionLoader: React.FC<PageTransitionLoaderProps> = ({ isVisible, title }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none flex flex-col justify-between">
      {/* Top Bar Fast Progress Indicator */}
      <div className="w-full bg-slate-200/20 h-1 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-indigo-500 animate-bar-progress shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
      </div>

      {/* Center Backdrop & Creative System Loader GIF / Graphic */}
      <div className="flex-1 flex items-center justify-center bg-slate-950/45 backdrop-blur-md transition-all duration-200 pointer-events-auto">
        <div className="bg-[#0b1c30]/95 border border-slate-700/80 rounded-2xl p-6 md:p-8 max-w-sm w-full mx-4 shadow-2xl text-center flex flex-col items-center space-y-4 animate-fade-in relative overflow-hidden">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />

          {/* Creative Animated GIF / SVG Spinner Emblem */}
          <div className="relative w-20 h-20 flex items-center justify-center my-1">
            {/* Pulsing Outer Neon Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-emerald-400/30 border-t-emerald-400 animate-spin" />
            
            {/* Reverse Counter-Spinning Cyber Ring */}
            <div className="absolute inset-2 rounded-full border-2 border-dashed border-cyan-400/40 animate-spin [animation-duration:3s] [animation-direction:reverse]" />

            {/* Glowing Sword / Shield Core Icon */}
            <div className="w-12 h-12 bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 animate-sword-spin">
              <Zap className="w-6 h-6 text-emerald-100 fill-emerald-100/20" />
            </div>

            {/* Micro Sparkle Tag */}
            <div className="absolute -top-1 -right-1 bg-emerald-500 text-slate-950 p-1 rounded-full shadow-md animate-bounce">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Loading Label & Target Title */}
          <div className="space-y-1 z-10">
            <h4 className="text-sm font-bold text-white tracking-wide flex items-center justify-center space-x-1.5">
              <span>{title || 'Carregando Módulo...'}</span>
            </h4>
            <p className="text-[11px] text-emerald-400/90 font-mono flex items-center justify-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Sincronizando Freesworder Engine</span>
            </p>
          </div>

          {/* Micro Progress Track */}
          <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden border border-slate-700/50">
            <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 animate-bar-progress rounded-full" />
          </div>

          {/* Footer Badge */}
          <div className="pt-1 flex items-center justify-between w-full text-[10px] text-slate-400 border-t border-slate-800/80 font-mono">
            <span className="flex items-center space-x-1">
              <Shield className="w-3 h-3 text-emerald-400" />
              <span>FREESWORDER OS</span>
            </span>
            <span className="text-emerald-400 font-bold">CARREGANDO...</span>
          </div>

        </div>
      </div>
    </div>
  );
};
