"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Search,
    Filter,
    MapPin,
    Bed,
    Bath,
    Square,
    MoreVertical,
    Download,
    Copy,
    Archive,
    Eye,
} from "lucide-react";

const properties = [
    {
        id: "1",
        title: "The Monument Thong Lo",
        area: "Thong Lo",
        price: "฿85,000/month",
        size: "45 sqm",
        bedrooms: 1,
        bathrooms: 1,
        status: "Available",
        image: "/api/placeholder/400/300",
        description: "Modern studio in prime location",
        descriptionTH: "สตูดิโอโมเดิร์นในทำเลทอง",
        facilities: ["Pool", "Gym", "Parking"],
        terms: "1 year lease",
    },
    {
        id: "2",
        title: "Park Origin Phrom Phong",
        area: "Phrom Phong",
        price: "฿42,000/month",
        size: "32 sqm",
        bedrooms: 1,
        bathrooms: 1,
        status: "Rented",
        image: "/api/placeholder/400/300",
        description: "Cozy studio near BTS",
        descriptionTH: "สตูดิโอน่ารักใกล้ BTS",
        facilities: ["Gym", "Concierge"],
        terms: "6 months lease",
    },
    {
        id: "3",
        title: "Ashton Silom",
        area: "Silom",
        price: "฿65,000/month",
        size: "55 sqm",
        bedrooms: 2,
        bathrooms: 1,
        status: "Available",
        image: "/api/placeholder/400/300",
        description: "Spacious 2BR with city view",
        descriptionTH: "2 ห้องนอนกว้างขวางพร้อมวิวเมือง",
        facilities: ["Pool", "Gym", "Parking", "Rooftop"],
        terms: "1 year lease",
    },
    {
        id: "4",
        title: "Tela Thong Lo",
        area: "Thong Lo",
        price: "฿120,000/month",
        size: "80 sqm",
        bedrooms: 2,
        bathrooms: 2,
        status: "Available",
        image: "/api/placeholder/400/300",
        description: "Luxury 2BR penthouse",
        descriptionTH: "เพนต์เฮาส์หรู 2 ห้องนอน",
        facilities: ["Pool", "Gym", "Parking", "Rooftop", "Concierge"],
        terms: "1 year lease",
    },
];

export default function PropertiesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedArea, setSelectedArea] = useState("all");
    const [selectedStatus, setSelectedStatus] = useState("all");

    const filteredProperties = properties.filter((property) => {
        const matchesSearch =
            property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.area.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesArea = selectedArea === "all" || property.area === selectedArea;
        const matchesStatus =
            selectedStatus === "all" || property.status.toLowerCase() === selectedStatus.toLowerCase();
        return matchesSearch && matchesArea && matchesStatus;
    });

    const areas = Array.from(new Set(properties.map((p) => p.area)));

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading">
                        Properties
                    </h2>
                    <p className="text-muted-foreground">
                        Manage your property listings and availability
                    </p>
                </div>
                <Button>
                    <span className="mr-2">+</span>
                    Add Property
                </Button>
            </div>

            {/* Search and Filters */}
            <Card>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search properties..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <select
                            value={selectedArea}
                            onChange={(e) => setSelectedArea(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                        >
                            <option value="all">All Areas</option>
                            {areas.map((area) => (
                                <option key={area} value={area}>
                                    {area}
                                </option>
                            ))}
                        </select>
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                        >
                            <option value="all">All Status</option>
                            <option value="available">Available</option>
                            <option value="rented">Rented</option>
                        </select>
                        <Button variant="outline" className="w-full">
                            <Filter className="mr-2 h-4 w-4" />
                            More Filters
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                    <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20">
                            <Badge
                                className={`absolute top-3 right-3 ${
                                    property.status === "Available"
                                        ? "bg-green-500"
                                        : "bg-gray-500"
                                }`}
                            >
                                {property.status}
                            </Badge>
                        </div>
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <CardTitle className="text-lg">{property.title}</CardTitle>
                                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                        <MapPin className="h-3 w-3" />
                                        {property.area}
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-bold text-primary">
                                        {property.price}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Bed className="h-4 w-4" />
                                        {property.bedrooms}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Bath className="h-4 w-4" />
                                        {property.bathrooms}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Square className="h-4 w-4" />
                                        {property.size}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-1">
                                    {property.facilities.slice(0, 3).map((facility) => (
                                        <Badge key={facility} variant="outline" className="text-xs">
                                            {facility}
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2 pt-2">
                                    <Button variant="outline" size="sm" className="flex-1">
                                        <Eye className="mr-2 h-4 w-4" />
                                        View
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredProperties.length === 0 && (
                <Card>
                    <CardContent className="py-12 text-center">
                        <p className="text-muted-foreground">No properties found matching your criteria.</p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}

