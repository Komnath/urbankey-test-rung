"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";

import { ThemeProvider } from "next-themes";

export function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isDashboardPage = pathname?.startsWith("/dashboard") ||
        pathname?.startsWith("/properties") ||
        pathname?.startsWith("/clients") ||
        pathname?.startsWith("/documentation") ||
        pathname?.startsWith("/settings");

    if (!isDashboardPage) {
        return (
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
                {children}
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <div className="flex h-screen bg-muted/20">
                <Sidebar />
                <main className="flex-1 overflow-y-auto">
                    <div className="container mx-auto p-8">
                        {children}
                    </div>
                </main>
            </div>
        </ThemeProvider>
    );
}
