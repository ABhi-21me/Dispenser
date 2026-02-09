
import React from 'react';
import { Beverage } from '../types';

interface ActionPanelProps {
  beverage: Beverage | null;
  onInitiate: () => void;
  onCancel: () => void;
  isProcessing: boolean;
}

const ActionPanel: React.FC<ActionPanelProps> = ({ beverage, onInitiate, onCancel, isProcessing }) => {
  if (!beverage) return null;

  return (
    <div className="mt-2 px-4 @container">
      <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 backdrop-blur-2xl p-3 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <span className="material-symbols-outlined text-9xl">wine_bar</span>
        </div>

        <div className="flex flex-col gap-2 relative z-10 max-w-2xl">
          <div className="flex items-center gap-3">
            <div className={`size-3 bg-primary rounded-full ${isProcessing ? 'animate-ping' : ''}`}></div>
            <p className="text-primary text-sm font-bold uppercase tracking-[0.3em]">
              {isProcessing ? 'Pour In Progress' : 'Selection Active'}
            </p>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight">
            {beverage.name} <span className="text-white/40 text-sm font-medium ml-2">— Premium Pour</span>
          </h2>
          <p className="text-white/60 text-xs leading-relaxed">
            {beverage.description}
          </p>
          <div className="flex gap-3 mt-1">
            <div className="px-3 py-1.5 bg-white/5 rounded border border-white/10">
              <p className="text-[10px] text-white/40 uppercase font-bold mb-1">Estimated Pour</p>
              <p className="text-sm font-bold">{beverage.estimatedPour}</p>
            </div>
            <div className="px-3 py-1.5 bg-white/5 rounded border border-white/10">
              <p className="text-[10px] text-white/40 uppercase font-bold mb-1">Pressure</p>
              <p className="text-sm font-bold">{beverage.pressure}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center gap-2 relative z-10 min-w-[240px]">
          <div className="text-center mb-2">
            <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Service Fee</p>
            <p className="text-lg font-bold">${beverage.price.toFixed(2)}</p>
          </div>
          <button
            disabled={isProcessing || !beverage.tags.includes('In Stock')}
            onClick={onInitiate}
            className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold uppercase tracking-widest transition-all ${isProcessing || !beverage.tags.includes('In Stock')
              ? 'bg-white/10 text-white/40'
              : 'bg-primary text-background-dark shadow-[0_0_30px_rgba(32,211,238,0.4)] hover:shadow-[0_0_50px_rgba(32,211,238,0.6)]'
              }`}
          >
            <span className="material-symbols-outlined">
              {isProcessing ? 'hourglass_top' : !beverage.tags.includes('In Stock') ? 'block' : 'play_circle'}
            </span>
            <span>{isProcessing ? 'Pouring...' : !beverage.tags.includes('In Stock') ? 'Out of Stock' : 'Initiate Pour'}</span>
          </button>
          <button
            onClick={onCancel}
            className="w-full py-3 text-white/40 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
          >
            Cancel Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActionPanel;
