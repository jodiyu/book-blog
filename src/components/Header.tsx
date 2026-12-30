"use client";

import Link from "next/link";
import { Button } from '@/components/ui/button';
import { ModeToggle } from "@/components/ui/mode-toggle";
import { useCarousel } from "@/contexts/CarouselContext";
import { useBooks } from "@/contexts/BooksContext";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Pause, Play } from "lucide-react";

export function Header() {
    const { isPaused, togglePaused, selectedYear, setSelectedYear } = useCarousel();
    const { books } = useBooks();
    const years = [...new Set(books.flatMap((book) =>
        typeof book.yearRead === "number" ? [book.yearRead] : []
    ))].sort((a, b) => b - a);

    return (
            <header className="w-full flex justify-center items-center py-4 border-b font-serif">
                <nav className="flex gap-6">
                    <Link href="/">
                        <Button variant="ghost">Library</Button>
                    </Link>
                    <Link href="/about">
                        <Button variant="ghost">About</Button>
                    </Link>
                </nav>
                <div className="absolute right-6 flex gap-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" aria-label="Filter books by year read">
                                {selectedYear ?? "All years"}
                                <ChevronDown aria-hidden="true" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuRadioGroup
                                value={selectedYear === null ? "all" : String(selectedYear)}
                                onValueChange={(value) => setSelectedYear(value === "all" ? null : Number(value))}
                            >
                                <DropdownMenuRadioItem value="all">All years</DropdownMenuRadioItem>
                                {years.map((year) => (
                                    <DropdownMenuRadioItem key={year} value={String(year)}>
                                        {year}
                                    </DropdownMenuRadioItem>
                                ))}
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={togglePaused}
                        aria-label={isPaused ? "Play carousel" : "Pause carousel"}
                        aria-pressed={isPaused}
                    >
                        {isPaused ? <Play className="h-[1.2rem] w-[1.2rem]" /> : <Pause className="h-[1.2rem] w-[1.2rem]" />}
                    </Button>
                    <ModeToggle />
                </div>
            </header>
    )
}