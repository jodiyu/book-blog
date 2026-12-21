'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

type CarouselContextType = {
    isPaused: boolean;
    togglePaused: () => void;
};

const CarouselContext = createContext<CarouselContextType | undefined>(undefined);

export function CarouselProvider({ children }: { children: ReactNode }) {
    const [isPaused, setIsPaused] = useState(false);

    return (
        <CarouselContext.Provider value={{ isPaused, togglePaused: () => setIsPaused((paused) => !paused) }}>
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
