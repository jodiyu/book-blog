'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

type CarouselContextType = {
    isPaused: boolean;
    togglePaused: () => void;
    selectedYear: number | null;
    setSelectedYear: (year: number | null) => void;
};

const CarouselContext = createContext<CarouselContextType | undefined>(undefined);

export function CarouselProvider({ children }: { children: ReactNode }) {
    const [isPaused, setIsPaused] = useState(false);
    const [selectedYear, setSelectedYear] = useState<number | null>(null);

    return (
        <CarouselContext.Provider value={{
            isPaused,
            togglePaused: () => setIsPaused((paused) => !paused),
            selectedYear,
            setSelectedYear,
        }}>
            {children}
        </CarouselContext.Provider>
    );
}

export function useCarousel() {
    const context = useContext(CarouselContext);
    if (context === undefined) {
        throw new Error('useCarousel must be used within a CarouselProvider');
    }
    return context;
}
