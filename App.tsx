
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import PourCard from './components/PourCard';
import ActionPanel from './components/ActionPanel';
import BeverageCarousel from './components/BeverageCarousel';
import VolumeSelection from './components/VolumeSelection';
import PaymentGateway from './components/PaymentGateway';
import Dispensing from './components/Dispensing';
import PourComplete from './components/PourComplete';
import Footer from './components/Footer';
import { BEVERAGES } from './constants';
import { Beverage, CollectionTab, AppView, VolumeOption } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('selection');
  const [selectedBeverage, setSelectedBeverage] = useState<Beverage | null>(BEVERAGES[1]);
  const [activeTab, setActiveTab] = useState<CollectionTab>(CollectionTab.ALL);
  const [isProcessing, setIsProcessing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(165);
  const [selectedVolume, setSelectedVolume] = useState<VolumeOption | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelect = (bev: Beverage) => {
    if (isProcessing) return;
    setSelectedBeverage(bev);
  };

  const handleInitiatePour = useCallback(() => {
    setView('volume');
  }, []);

  const handleVolumeSelected = (volume: VolumeOption) => {
    setSelectedVolume(volume);
    setView('payment');
  };

  const handlePaymentInitiated = () => {
    // Payment is "on hold", transition to dispensing
    setView('pouring');
    setIsProcessing(true);
  };

  const handlePourCompleted = () => {
    // Finalize process visually
    setView('complete');
  };

  const handleReturnToHome = () => {
    setIsProcessing(false);
    setView('selection');
    setSelectedVolume(null);
  };

  const handleCancelSelection = () => {
    if (isProcessing) return;
    setSelectedBeverage(null);
  };

  const handleBackToVolume = () => {
    setView('volume');
  };

  const filteredBeverages = BEVERAGES.filter((bev) => {
    return activeTab === CollectionTab.ALL || bev.category === activeTab;
  });

  const handleTabChange = (tab: string) => {
    const tabMap: Record<string, CollectionTab> = {
      'All Spirits': CollectionTab.ALL,
      'Scotch': CollectionTab.SINGLE_MALT,
      'Craft Beer': CollectionTab.ARTISAN_ALES,
      'Zero Proof': CollectionTab.HOUSE_BOTANICAL,
    };
    setActiveTab(tabMap[tab] || CollectionTab.ALL);
  };

  return (
    <div className="relative z-10 flex flex-col h-screen overflow-hidden">
      <div className="scanline-overlay"></div>
      <div className="fixed inset-0 neon-pulse pointer-events-none"></div>

      {(view === 'selection' || view === 'pouring') && (
        <Header
          activeTab={activeTab === CollectionTab.ALL ? 'All Spirits' :
            activeTab === CollectionTab.SINGLE_MALT ? 'Scotch' :
              activeTab === CollectionTab.ARTISAN_ALES ? 'Craft Beer' : 'Zero Proof'}
          onTabChange={handleTabChange}
        />
      )}

      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 py-2 relative z-20 overflow-hidden">
        {view === 'selection' ? (
          <>
            <div className="flex flex-col md:flex-row items-end justify-between mb-2 px-4 gap-2">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-1">Select Your Pour</h1>
                <p className="text-white/50 text-xs md:text-sm">Curated premium beverages dispensed at precision temperature.</p>
              </div>
            </div>

            <BeverageCarousel
              beverages={filteredBeverages}
              selectedBeverage={selectedBeverage}
              onSelect={handleSelect}
              isProcessing={false}
            />

            <ActionPanel
              beverage={selectedBeverage}
              onInitiate={handleInitiatePour}
              onCancel={handleCancelSelection}
              isProcessing={false}
            />
          </>
        ) : view === 'volume' ? (
          <VolumeSelection
            beverage={selectedBeverage!}
            onProceed={handleVolumeSelected}
            onBack={() => setView('selection')}
          />
        ) : view === 'payment' ? (
          <PaymentGateway
            amount={selectedVolume ? selectedVolume.volume * selectedVolume.unitPrice : 0}
            onPay={handlePaymentInitiated}
            onCancel={handleBackToVolume}
          />
        ) : view === 'pouring' ? (
          <Dispensing
            beverage={selectedBeverage!}
            volume={selectedVolume!}
            onComplete={handlePourCompleted}
          />
        ) : view === 'complete' ? (
          <PourComplete onFinish={handleReturnToHome} />
        ) : null}
      </main>

      {(view === 'selection' || view === 'pouring') && <Footer />}
    </div>
  );
};

export default App;
