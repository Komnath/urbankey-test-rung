"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-8">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center space-x-2">
                        <img src="/logo.png" alt="UrbanKey Logo" className="h-8 w-auto" />
                        <span className="text-2xl font-bold font-heading tracking-wider text-primary">
                            Urban<span className="text-accent">Key</span>
                        </span>
                    </Link>
                </div>
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="#features" className="hover:text-primary transition-colors">
                        Features
                    </Link>
                    <Link href="#pricing" className="hover:text-primary transition-colors">
                        Pricing
                    </Link>
                    <Link href="#about" className="hover:text-primary transition-colors">
                        About
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                        <Button variant="ghost" className="hidden sm:inline-flex">
                            Sign In
                        </Button>
                    </Link>
                    <Link href="/dashboard">
                        <Button>Get Started</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
