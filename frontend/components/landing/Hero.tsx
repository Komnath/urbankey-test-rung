"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, ShieldCheck, Zap } from "lucide-react";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-background pt-16 md:pt-24 lg:pt-32 pb-16">
            <div className="container px-4 md:px-8">
                <div className="flex flex-col items-center text-center space-y-8">
                    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
                        <span className="flex h-2 w-2 rounded-full bg-accent mr-2"></span>
                        v1.0 is now live
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight font-heading sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl">
                        The <span className="text-primary">Mission Control</span> for <br className="hidden sm:inline" />
                        <span className="text-accent">Elite Real Estate Agents</span>
                    </h1>

                    <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
                        UrbanKey is the dashboard-first CRM designed to close deals faster.
                        Track listings, manage clients, and analyze performance with premium intelligence tools.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Link href="/dashboard">
                            <Button size="lg" className="w-full sm:w-auto gap-2 text-base h-12 px-8">
                                Launch Dashboard <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                        <Link href="#features">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base h-12 px-8">
                                Explore Features
                            </Button>
                        </Link>
                    </div>

                    <div className="mt-16 w-full max-w-5xl rounded-xl border bg-card shadow-2xl overflow-hidden">
                        <div className="border-b bg-muted/50 px-4 py-2 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="h-3 w-3 rounded-full bg-red-400/80"></div>
                                <div className="h-3 w-3 rounded-full bg-yellow-400/80"></div>
                                <div className="h-3 w-3 rounded-full bg-green-400/80"></div>
                            </div>
                            <div className="mx-auto h-6 w-64 rounded-md bg-muted/50"></div>
                        </div>
                        <div className="aspect-[16/9] bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center text-muted-foreground">
                            {/* Placeholder for a dashboard screenshot or interactive demo */}
                            <div className="text-center p-8">
                                <BarChart3 className="h-16 w-16 mx-auto mb-4 text-primary/20" />
                                <p className="text-lg font-medium">Interactive Dashboard Preview</p>
                                <p className="text-sm">Real-time analytics and deal tracking</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 z-[-1] h-full w-full bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(212,164,95,0.15),rgba(255,255,255,0))]"></div>
        </section>
    );
}
