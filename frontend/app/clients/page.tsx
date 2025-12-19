"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Search,
    Filter,
    User,
    Phone,
    Mail,
    Calendar,
    MapPin,
    DollarSign,
    MoreVertical,
    Eye,
} from "lucide-react";

const clients = [
    {
        id: "1",
        name: "John Smith",
        email: "john.smith@email.com",
        phone: "+66 81 234 5678",
        budget: "฿50,000 - ฿80,000",
        preferredArea: "Thong Lo, Phrom Phong",
        moveInDate: "2024-03-01",
        status: "Active",
        matchedProperties: 5,
        lastFollowUp: "2024-01-10",
    },
    {
        id: "2",
        name: "Sarah Johnson",
        email: "sarah.j@email.com",
        phone: "+66 82 345 6789",
        budget: "฿40,000 - ฿60,000",
        preferredArea: "Sukhumvit",
        moveInDate: "2024-02-15",
        status: "Active",
        matchedProperties: 3,
        lastFollowUp: "2024-01-12",
    },
    {
        id: "3",
        name: "Michael Chen",
        email: "m.chen@email.com",
        phone: "+66 83 456 7890",
        budget: "฿60,000 - ฿100,000",
        preferredArea: "Silom, Sathorn",
        moveInDate: "2024-04-01",
        status: "Negotiating",
        matchedProperties: 2,
        lastFollowUp: "2024-01-14",
    },
    {
        id: "4",
        name: "Emma Wilson",
        email: "emma.w@email.com",
        phone: "+66 84 567 8901",
        budget: "฿100,000+",
        preferredArea: "Thong Lo",
        moveInDate: "2024-05-01",
        status: "Active",
        matchedProperties: 8,
        lastFollowUp: "2024-01-15",
    },
];

export default function ClientsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedBudget, setSelectedBudget] = useState("all");
    const [selectedStatus, setSelectedStatus] = useState("all");

    const filteredClients = clients.filter((client) => {
        const matchesSearch =
            client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            client.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesBudget = selectedBudget === "all" || true; // Simplified
        const matchesStatus =
            selectedStatus === "all" || client.status.toLowerCase() === selectedStatus.toLowerCase();
        return matchesSearch && matchesBudget && matchesStatus;
    });

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">
                        Clients
                    </h2>
                    <p className="text-muted-foreground">
                        Manage your client relationships and requirements
                    </p>
                </div>
                <Button>
                    <span className="mr-2">+</span>
                    Add Client
                </Button>
            </div>

            {/* Search and Filters */}
            <Card>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search clients..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <select
                            value={selectedBudget}
                            onChange={(e) => setSelectedBudget(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                        >
                            <option value="all">All Budgets</option>
                            <option value="low">฿40,000 - ฿60,000</option>
                            <option value="mid">฿60,000 - ฿100,000</option>
                            <option value="high">฿100,000+</option>
                        </select>
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="negotiating">Negotiating</option>
                        </select>
                        <Button variant="outline" className="w-full">
                            <Filter className="mr-2 h-4 w-4" />
                            More Filters
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Clients Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredClients.map((client) => (
                    <Card key={client.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
                                        {client.name.charAt(0)}
                                    </div>
                                    <div>
                                        <CardTitle className="text-lg">{client.name}</CardTitle>
                                        <Badge
                                            variant={
                                                client.status === "Active"
                                                    ? "default"
                                                    : "secondary"
                                            }
                                            className="mt-1"
                                        >
                                            {client.status}
                                        </Badge>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    {client.email}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Phone className="h-4 w-4" />
                                    {client.phone}
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                    <span className="font-medium">{client.budget}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    {client.preferredArea}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Calendar className="h-4 w-4" />
                                    Move-in: {new Date(client.moveInDate).toLocaleDateString()}
                                </div>
                                <div className="pt-3 border-t">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">
                                            Matched Properties:
                                        </span>
                                        <Badge variant="outline">{client.matchedProperties}</Badge>
                                    </div>
                                    <div className="flex items-center justify-between text-sm mt-2">
                                        <span className="text-muted-foreground">Last Follow-up:</span>
                                        <span>{new Date(client.lastFollowUp).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm" className="w-full mt-4">
                                    <Eye className="mr-2 h-4 w-4" />
                                    View Details
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredClients.length === 0 && (
                <Card>
                    <CardContent className="py-12 text-center">
                        <p className="text-muted-foreground">No clients found matching your criteria.</p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}

