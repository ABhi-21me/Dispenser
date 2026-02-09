
import React from 'react';
import { Beverage } from '../types';

interface PourCardProps {
  beverage: Beverage;
  isSelected: boolean;
  onSelect: (beverage: Beverage) => void;
  isProcessing?: boolean;
}

const PourCard: React.FC<PourCardProps> = ({ beverage, isSelected, onSelect, isProcessing }) => {
  const inStock = beverage.tags.includes('In Stock');

  return (
    <div
      onClick={() => onSelect(beverage)}
      className={`glass-card rounded-xl overflow-hidden group transition-all duration-300 flex flex-col cursor-pointer border ${isSelected ? 'border-primary/70 shadow-[0_0_20px_rgba(32,211,238,0.2)]' : 'border-white/10 hover:border-primary/30'
        }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url('${beverage.image}')` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 to-transparent"></div>

        {/* Stock Status Badge */}
        <div className={`absolute top-3 right-3 backdrop-blur-md px-3 py-1.5 rounded-full border flex items-center gap-2 ${inStock
            ? 'bg-background-dark/80 border-green-500/30'
            : 'bg-background-dark/80 border-red-500/30'
          }`}>
          <span className={`size-2 rounded-full ${inStock ? 'bg-green-500' : 'bg-red-500'}`}></span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <div className="absolute bottom-2 left-2 right-2">
          <p className="text-[10px] text-primary font-bold uppercase tracking-tighter mb-1">{beverage.type}</p>
          <h3 className="text-base font-bold leading-tight">{beverage.name}</h3>
        </div>
      </div>

      <div className="p-3 flex-1 flex flex-col justify-end">
        <button
          className={`w-full py-2 rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${isSelected
            ? 'bg-primary text-background-dark shadow-[0_0_15px_rgba(32,211,238,0.3)]'
            : 'bg-white/5 border border-white/10 group-hover:bg-primary group-hover:text-background-dark'
            }`}
        >
          {isSelected && isProcessing ? 'Initiating...' : isSelected ? 'Selected' : 'Select Spirit'}
        </button>
      </div>
    </div>
  );
};

export default PourCard;
