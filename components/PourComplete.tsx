
import React, { useEffect } from 'react';

interface PourCompleteProps {
  onFinish: () => void;
}

const PourComplete: React.FC<PourCompleteProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 5000); // Return to home after 5 seconds
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full text-center animate-in fade-in zoom-in duration-700">
      <div className="relative mb-12">
        <div className="size-48 rounded-full bg-green-500/20 flex items-center justify-center animate-pulse">
          <div className="size-36 rounded-full bg-green-500 flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.6)]">
            <span className="material-symbols-outlined text-background-dark text-7xl font-black">check</span>
          </div>
        </div>
      </div>

      <h1 className="text-7xl font-black text-green-500 uppercase tracking-tighter mb-4 drop-shadow-[0_0_20px_rgba(34,197,94,0.3)]">
        Pour Complete
      </h1>

      <p className="text-white/70 text-2xl font-medium mb-12">
        Thank you for your order. Enjoy your drink!
      </p>

      <div className="flex flex-col gap-4 items-center">
        <div className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
          <span className="material-symbols-outlined text-green-500">payments</span>
          <span className="text-sm font-bold uppercase tracking-widest text-white/60">
            Payment Processed Successfully
          </span>
        </div>
        <button
          onClick={onFinish}
          className="text-xs font-bold text-primary uppercase tracking-[0.3em] hover:text-white transition-colors mt-8"
        >
          Return to Selection Menu
        </button>
      </div>
    </div>
  );
};

export default PourComplete;
