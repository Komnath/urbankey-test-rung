"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    User,
    Mail,
    Phone,
    Lock,
    CreditCard,
    Bell,
    Download,
    Globe,
} from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight font-heading">
                    Settings
                </h2>
                <p className="text-muted-foreground">
                    Manage your account settings and preferences
                </p>
            </div>

            {/* Profile Section */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Profile
                    </CardTitle>
                    <CardDescription>
                        Update your personal information
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Full Name</label>
                            <Input placeholder="John Doe" defaultValue="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Phone</label>
                            <Input placeholder="+66 81 234 5678" defaultValue="+66 81 234 5678" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input
                                type="email"
                                placeholder="john@example.com"
                                defaultValue="john@example.com"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Password</label>
                            <div className="flex gap-2">
                                <Input type="password" placeholder="••••••••" className="flex-1" />
                                <Button variant="outline">
                                    <Lock className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                    <Button>Save Changes</Button>
                </CardContent>
            </Card>

            {/* Subscription & Billing */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Subscription & Billing
                    </CardTitle>
                    <CardDescription>
                        Manage your subscription plan and billing information
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold">Professional Plan</h3>
                                <Badge>Active</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                                Renews on February 15, 2024
                            </p>
                        </div>
                        <Button variant="outline">Manage Subscription</Button>
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium">Payment Method</p>
                            <p className="text-sm text-muted-foreground">•••• •••• •••• 4242</p>
                        </div>
                        <Button variant="outline">Update</Button>
                    </div>
                </CardContent>
            </Card>

            {/* Export Preferences */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Download className="h-5 w-5" />
                        Export Preferences
                    </CardTitle>
                    <CardDescription>
                        Configure your default export settings
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Default Format</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2">
                                <input type="radio" name="format" value="jpeg" defaultChecked />
                                <span>JPEG</span>
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="radio" name="format" value="pdf" />
                                <span>PDF</span>
                            </label>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Default Language</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2">
                                <input type="radio" name="language" value="th" defaultChecked />
                                <span>Thai (TH)</span>
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="radio" name="language" value="eng" />
                                <span>English (ENG)</span>
                            </label>
                        </div>
                    </div>
                    <Button>Save Preferences</Button>
                </CardContent>
            </Card>

            {/* Notification Preferences */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="h-5 w-5" />
                        Notification Preferences
                    </CardTitle>
                    <CardDescription>
                        Choose how you want to be notified
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-3">
                        <label className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Email Notifications</p>
                                <p className="text-xs text-muted-foreground">
                                    Receive updates via email
                                </p>
                            </div>
                            <input type="checkbox" defaultChecked />
                        </label>
                        <label className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Contract Expiry Alerts</p>
                                <p className="text-xs text-muted-foreground">
                                    Get notified before contracts expire
                                </p>
                            </div>
                            <input type="checkbox" defaultChecked />
                        </label>
                        <label className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Follow-up Reminders</p>
                                <p className="text-xs text-muted-foreground">
                                    Reminders for client follow-ups
                                </p>
                            </div>
                            <input type="checkbox" defaultChecked />
                        </label>
                        <label className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Document Alerts</p>
                                <p className="text-xs text-muted-foreground">
                                    Alerts for missing documents
                                </p>
                            </div>
                            <input type="checkbox" defaultChecked />
                        </label>
                    </div>
                    <Button>Save Preferences</Button>
                </CardContent>
            </Card>
        </div>
    );
}

