"use client";

import Link from "next/link";
import { Button } from '@/components/ui/button';
import { ModeToggle } from "@/components/ui/mode-toggle";
import { useCarousel } from "@/contexts/CarouselContext";
import { Pause, Play } from "lucide-react";

export function Header() {
    const { isPaused, togglePaused } = useCarousel();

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