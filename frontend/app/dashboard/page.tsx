"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { stats, recentDeals, performanceData, topAreas, alerts } from "@/lib/data";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { ArrowUpRight, ArrowDownRight, Plus, Download, AlertCircle, Home, Users, FileText } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">
                        Dashboard
                    </h2>
                    <p className="text-muted-foreground">
                        Welcome back. Here's what's happening today.
                    </p>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            {stat.trend === "up" ? (
                                <ArrowUpRight className="h-4 w-4 text-green-500" />
                            ) : (
                                <ArrowDownRight className="h-4 w-4 text-red-500" />
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                                <span
                                    className={
                                        stat.trend === "up" ? "text-green-500" : "text-red-500"
                                    }
                                >
                                    {stat.change}
                                </span>{" "}
                                {stat.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Shortcuts */}
            <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href="/properties?action=add">
                            <Button className="w-full justify-start" variant="outline">
                                <Plus className="mr-2 h-4 w-4" />
                                Add Property
                            </Button>
                        </Link>
                        <Link href="/clients?action=add">
                            <Button className="w-full justify-start" variant="outline">
                                <Plus className="mr-2 h-4 w-4" />
                                Add Client
                            </Button>
                        </Link>
                        <Button className="w-full justify-start" variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export Data
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Alerts */}
            {alerts.length > 0 && (
                <Card className="border-accent/20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertCircle className="h-5 w-5 text-accent" />
                            Alerts & Notifications
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {alerts.map((alert, index) => (
                                <div
                                    key={index}
                                    className={`flex items-center justify-between p-3 rounded-lg ${alert.priority === "high"
                                        ? "bg-red-50 border border-red-200"
                                        : "bg-yellow-50 border border-yellow-200"
                                        }`}
                                >
                                    <p className="text-sm font-medium">{alert.message}</p>
                                    <Badge
                                        variant={alert.priority === "high" ? "destructive" : "default"}
                                    >
                                        {alert.priority}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Top Performing Areas */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Top Performing Areas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {topAreas.map((area, index) => (
                                <div key={area.name} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                                            {index + 1}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">{area.name}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {area.count} listings
                                            </p>
                                        </div>
                                    </div>
                                    <Badge variant="outline" className="text-green-600 border-green-200">
                                        {area.change}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Deals */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Deals</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentDeals.map((deal) => (
                                <div key={deal.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            {deal.property}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {deal.client}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="text-right">
                                            <p className="text-sm font-medium">{deal.amount}</p>
                                            <p className="text-xs text-muted-foreground">{deal.date}</p>
                                        </div>
                                        <Badge
                                            variant={
                                                deal.status === "Closing"
                                                    ? "default"
                                                    : deal.status === "Negotiation"
                                                        ? "secondary"
                                                        : "outline"
                                            }
                                        >
                                            {deal.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Performance Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>Performance Overview</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={performanceData}>
                            <XAxis
                                dataKey="name"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `฿${value}`}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="value" fill="#120084" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}
