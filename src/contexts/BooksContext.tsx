'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getBooks } from '@/lib/api';

type Book = {
    id: number;
    title: string;
    author: string;
    quote?: string;
    review?: string;
    cover: string;
    genre: string;
    rating: number;
    yearRead?: number | null;
};

type BooksContextType = {
    books: Book[];
    loading: boolean;
    error: Error | null;
    refetch: () => Promise<void>;
    hasLoadedOnce: boolean; // Track if books have been loaded at least once this session
    markAsLoaded: () => void; // Mark that initial load is complete (after showing quote)
};

const BooksContext = createContext<BooksContextType | undefined>(undefined);

export function BooksProvider({ children }: { children: ReactNode }) {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

    const fetchBooks = async () => {
        const fetchStart = performance.now();
        console.log('[BooksContext] Starting fetch...');

        try {
            const data = await getBooks();
            const fetchEnd = performance.now();
            const duration = fetchEnd - fetchStart;

            console.log('[BooksContext] Fetched from API in', duration.toFixed(2), 'ms');
            console.log('[BooksContext] Books count:', data.length);

            setBooks(data);
            setHasLoadedOnce(true); // Mark as loaded when fetched from API
        } catch (err) {
            console.error('[BooksContext] Error in fetch:', err);
            setError(err as Error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch on mount
    useEffect(() => {
        fetchBooks();
    }, []);

    const refetch = async () => {
        setLoading(true);
        setError(null);
        await fetchBooks();
    };

    const markAsLoaded = () => {
        setHasLoadedOnce(true);
        console.log('[BooksContext] Marked as loaded - quote has been shown');
    };

    return (
        <BooksContext.Provider value={{ books, loading, error, refetch, hasLoadedOnce, markAsLoaded }}>
            {children}
        </BooksContext.Provider>
    );
}

export function useBooks() {
    const context = useContext(BooksContext);
    if (context === undefined) {
        throw new Error('useBooks must be used within a BooksProvider');
    }
    return context;
}
