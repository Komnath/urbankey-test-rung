"use client";

import {
    LayoutDashboard,
    TrendingUp,
    Users,
    Home,
    PieChart,
    ShieldCheck
} from "lucide-react";

const features = [
    {
        icon: LayoutDashboard,
        title: "Mission Control Dashboard",
        description: "A unified view of your entire operation. Track listings, leads, and deals in real-time from one central command center.",
    },
    {
        icon: TrendingUp,
        title: "Performance Intelligence",
        description: "Analyze your close rates, response times, and area strengths. Use data to refine your strategy and close more deals.",
    },
    {
        icon: Home,
        title: "Smart Listing Management",
        description: "Comprehensive listing details with automated status tracking, document management, and activity timelines.",
    },
    {
        icon: Users,
        title: "Client Lifecycle",
        description: "Manage clients from lead to after-sales. Track preferences, viewings, and communications in a dedicated profile.",
    },
    {
        icon: PieChart,
        title: "Market Insights",
        description: "Stay ahead with real-time market data. Monitor supply, demand, and price trends in your key areas.",
    },
    {
        icon: ShieldCheck,
        title: "Secure & Reliable",
        description: "Enterprise-grade security for your sensitive client data and contracts. Built for trust and reliability.",
    },
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-muted/30">
            <div className="container px-4 md:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight font-heading sm:text-4xl mb-4">
                        Everything you need to <span className="text-accent">dominate the market</span>
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        UrbanKey replaces scattered spreadsheets and basic tools with a powerful, integrated platform designed for modern real estate professionals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl border bg-background p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
