
import React, { useState, useEffect } from 'react';
import { Beverage, VolumeOption } from '../types';

interface DispensingProps {
  beverage: Beverage;
  volume: VolumeOption;
  onComplete: () => void;
}

const Dispensing: React.FC<DispensingProps> = ({ beverage, volume, onComplete }) => {
  const [currentMl, setCurrentMl] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const targetMl = volume.volume;
  const flowRate = 42.5; // ml/s as per image
  const progress = (currentMl / targetMl) * 100;

  useEffect(() => {
    const intervalTime = 50; // Update every 50ms
    const increment = (flowRate * intervalTime) / 1000;

    const timer = setInterval(() => {
      setCurrentMl(prev => {
        const next = prev + increment;
        if (next >= targetMl) {
          clearInterval(timer);
          setIsFinished(true);
          setTimeout(onComplete, 2000); // Wait 2 seconds to show completion status
          return targetMl;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [targetMl, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full text-center">
      {/* Header Info */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">
          {isFinished ? 'Dispensing Finished' : 'Pouring Your'} <span className="text-primary">{beverage.name}</span>
        </h1>
        <p className="text-white/40 text-xs font-bold uppercase tracking-[0.3em]">
          {isFinished ? 'All Parameters Verified' : 'Precision Flow Sensor Active'}
        </p>
      </div>

      {/* Large Counter */}
      <div className="relative mb-12 flex items-baseline justify-center gap-2">
        <span className={`text-[120px] font-black leading-none tracking-tighter transition-colors duration-500 ${isFinished ? 'text-green-500' : 'text-white'} drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>
          {Math.floor(currentMl)}
        </span>
        <span className={`text-3xl font-black uppercase tracking-tighter ${isFinished ? 'text-green-500' : 'text-primary'}`}>ml</span>
      </div>

      {/* Segmented Progress Bar */}
      <div className="w-full max-w-2xl px-6 mb-8">
        <div className="relative h-10 bg-white/5 rounded-2xl border border-white/10 p-2 overflow-hidden flex gap-1">
          {[...Array(15)].map((_, i) => {
            const segmentThreshold = (i + 1) * (100 / 15);
            const isActive = progress >= segmentThreshold - (100 / 30);
            return (
              <div
                key={i}
                className={`flex-1 rounded-md transition-all duration-300 ${isActive
                  ? isFinished ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'bg-primary shadow-[0_0_15px_rgba(32,211,238,0.5)]'
                  : 'bg-white/10'
                  }`}
              />
            );
          })}
        </div>
      </div>

      {/* Meta Stats */}
      <div className="flex gap-12">
        <div className="flex flex-col items-center">
          <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.2em] mb-2">Target Volume</p>
          <p className="text-2xl font-bold">{targetMl} ml</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.2em] mb-2">Flow Rate</p>
          <p className={`text-2xl font-bold transition-colors ${isFinished ? 'text-green-500' : 'text-primary'}`}>{isFinished ? '0.0' : flowRate} ml/s</p>
        </div>
      </div>

      {/* Floating Alert */}
      <div className="fixed bottom-32 left-1/2 -translate-x-1/2 w-full max-w-xs transition-all duration-500">
        <div className={`backdrop-blur-xl border rounded-full px-6 py-3 flex items-center justify-center gap-3 ${isFinished
          ? 'bg-green-500/10 border-green-500/20'
          : 'bg-[#1a1111]/80 border-red-500/20'
          }`}>
          <span className={`size-2 rounded-full ${isFinished ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500 animate-ping'}`}></span>
          <span className={`text-[10px] font-black uppercase tracking-widest ${isFinished ? 'text-green-500' : 'text-red-400'}`}>
            Status: {isFinished ? 'Complete - Secure' : 'Active - Dispensing'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Dispensing;
