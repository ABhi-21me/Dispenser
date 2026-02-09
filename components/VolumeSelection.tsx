
import React, { useState } from 'react';
import { Beverage, VolumeOption } from '../types';

interface VolumeSelectionProps {
  beverage: Beverage;
  onProceed: (volume: VolumeOption) => void;
  onBack: () => void;
}

const VOLUME_OPTIONS: VolumeOption[] = [
  {
    id: 'taster',
    label: 'Taster',
    volume: 60,
    unitPrice: 0.15,
    tagline: 'HIGH-INTENSITY',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'standard',
    label: 'Standard',
    volume: 330,
    unitPrice: 0.013,
    tagline: 'LOUNGE CHOICE',
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'premium',
    label: 'Premium',
    volume: 500,
    unitPrice: 0.012,
    tagline: 'MAXIMUM COLD',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=400'
  }
];

const VolumeSelection: React.FC<VolumeSelectionProps> = ({ beverage, onProceed, onBack }) => {
  const [selectedId, setSelectedId] = useState<string>('standard');
  const selectedOption = VOLUME_OPTIONS.find(o => o.id === selectedId)!;
  const totalPrice = selectedOption.volume * selectedOption.unitPrice;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-5xl mx-auto py-2 px-6">
      {/* Centered Header */}
      <div className="w-full flex justify-center items-center mb-4 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl">water_drop</span>
          <span className="text-xl font-bold tracking-tight">BrewPulse</span>
        </div>
      </div>

      <div className="text-center mb-4">
        <h1 className="text-3xl font-bold mb-2">Select Your Volume</h1>
        <p className="text-white/50 text-sm">Choose your serving size for the perfect luxury pour</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-4">
        {VOLUME_OPTIONS.map((option) => {
          const isSelected = selectedId === option.id;
          const optionPrice = (option.volume * option.unitPrice).toFixed(2);

          return (
            <div
              key={option.id}
              onClick={() => setSelectedId(option.id)}
              className={`relative group cursor-pointer transition-all duration-500 rounded-2xl overflow-hidden border ${isSelected
                ? 'border-primary ring-1 ring-primary/50 shadow-[0_0_30px_rgba(32,211,238,0.2)] scale-[1.02]'
                : 'border-white/10 hover:border-white/30 bg-white/5'
                }`}
            >
              <div className="relative aspect-square overflow-hidden p-3">
                <div
                  className="w-full h-full rounded-xl bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${option.image}')` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-xl"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white text-xl font-bold">{option.label}</span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-end">
                  <div className="flex flex-col gap-1">
                    <span className="text-primary text-2xl font-bold">{option.volume} ml</span>
                    <span className="text-[10px] font-bold text-white/40 tracking-widest uppercase">{option.tagline}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white text-xl font-bold">${optionPrice}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Price Display */}
      <div className="w-full bg-primary/5 border border-primary/30 rounded-2xl p-6 mb-6 flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] mb-1">Current Selection</p>
          <h2 className="text-white text-3xl font-bold">Total Price</h2>
        </div>
        <div className="relative z-10">
          <span className="text-primary text-5xl font-black">${totalPrice.toFixed(2)}</span>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-md flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 bg-white/5 border border-white/20 rounded-xl text-white font-bold text-base uppercase tracking-[0.2em] hover:bg-white/10 transition-all active:scale-95"
        >
          Cancel
        </button>
        <button
          onClick={() => onProceed(selectedOption)}
          className="flex-1 py-3 bg-primary rounded-xl text-background-dark font-black text-base uppercase tracking-[0.2em] shadow-[0_0_40px_rgba(32,211,238,0.4)] flex items-center justify-center gap-3 hover:shadow-[0_0_60px_rgba(32,211,238,0.6)] transition-all active:scale-95"
        >
          <span>Checkout</span>
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default VolumeSelection;
