
import React, { useRef } from 'react';
import { Beverage } from '../types';
import PourCard from './PourCard';

interface BeverageCarouselProps {
    beverages: Beverage[];
    selectedBeverage: Beverage | null;
    onSelect: (beverage: Beverage) => void;
    isProcessing: boolean;
}

const BeverageCarousel: React.FC<BeverageCarouselProps> = ({
    beverages,
    selectedBeverage,
    onSelect,
    isProcessing
}) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 400; // Adjusted for card width + gap
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="relative group w-full px-4">
            {/* Navigation Arrows */}
            <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-30 size-12 flex items-center justify-center rounded-full bg-background-dark/80 border border-primary/30 text-primary shadow-[0_0_20px_rgba(32,211,238,0.2)] opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 disabled:opacity-30 ml-2"
                aria-label="Previous"
            >
                <span className="material-symbols-outlined text-3xl">chevron_left</span>
            </button>

            <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-30 size-12 flex items-center justify-center rounded-full bg-background-dark/80 border border-primary/30 text-primary shadow-[0_0_20px_rgba(32,211,238,0.2)] opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 disabled:opacity-30 mr-2"
                aria-label="Next"
            >
                <span className="material-symbols-outlined text-3xl">chevron_right</span>
            </button>

            {/* Carousel Container */}
            <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto scrollbar-hide py-4 px-2 scroll-smooth"
                style={{ scrollSnapType: 'x mandatory' }}
            >
                {beverages.map((bev) => (
                    <div key={bev.id} className="min-w-[300px] max-w-[300px] scroll-snap-align-start">
                        <PourCard
                            beverage={bev}
                            isSelected={selectedBeverage?.id === bev.id}
                            onSelect={onSelect}
                            isProcessing={isProcessing}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BeverageCarousel;
