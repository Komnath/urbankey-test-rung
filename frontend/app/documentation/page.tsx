"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    FileText,
    Download,
    Eye,
    FileCheck,
    FileSignature,
    Receipt,
    PenTool,
    Plus,
    LayoutTemplate
} from "lucide-react";
import DocumentEditor from "@/components/documentation/DocumentEditor";
import TemplateBuilder from "@/components/documentation/TemplateBuilder";

const templates = [
    {
        id: "1",
        name: "Rental Agreement (Residential)",
        type: "rent",
        language: "TH/ENG",
        description: "Standard residential rental agreement with auto-fill",
        category: "Agreement",
        icon: FileText,
    },
    {
        id: "2",
        name: "Sale & Purchase Agreement",
        type: "buy",
        language: "TH/ENG",
        description: "Official S&P agreement for property dealings",
        category: "Agreement",
        icon: FileCheck,
    },
    {
        id: "3",
        name: "Commission Agreement",
        type: "commission",
        language: "TH",
        description: "Agent commission contract",
        category: "Internal",
        icon: Receipt,
    },
    {
        id: "4",
        name: "Exclusive Listing Agreement",
        type: "commission",
        language: "TH",
        description: "Exclusive right to sell agreement",
        category: "Agreement",
        icon: FileSignature,
    },
    {
        id: "5",
        name: "Offer Letter / Booking Form",
        type: "booking",
        language: "TH/ENG",
        description: "Official offer and reservation form",
        category: "Offer",
        icon: FileSignature,
    },
    {
        id: "6",
        name: "Receipt / Payment Acknowledgement",
        type: "receipt",
        language: "TH/ENG",
        description: "Standard receipt for deposit or rent",
        category: "Financial",
        icon: Receipt,
    },
];

const forms = [
    {
        id: "1",
        name: "Purchase Intent Form",
        description: "Declaration of intent to purchase property",
        category: "Purchase",
        icon: FileSignature,
    },
    {
        id: "2",
        name: "Acceptance Form",
        description: "Property offer acceptance documentation",
        category: "Acceptance",
        icon: FileCheck,
    },
];

export default function DocumentationPage() {
    const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);
    const [activeTab, setActiveTab] = useState<'templates' | 'documents' | 'custom'>('templates');
    const [drafts, setDrafts] = useState<any[]>([]);
    const [customTemplates, setCustomTemplates] = useState<any[]>([]);
    const [isBuilding, setIsBuilding] = useState(false);

    useEffect(() => {
        // Load drafts
        const savedDrafts = JSON.parse(localStorage.getItem('urbanKey_drafts') || '[]');
        setDrafts(savedDrafts.reverse());

        // Load custom templates
        const savedTemplates = JSON.parse(localStorage.getItem('urbanKey_custom_templates') || '[]');
        setCustomTemplates(savedTemplates.reverse());
    }, [activeTab, isBuilding]);

    const handleSaveTemplate = (newTemplate: any) => {
        const updated = [newTemplate, ...customTemplates];
        setCustomTemplates(updated);
        localStorage.setItem('urbanKey_custom_templates', JSON.stringify(updated));
        setIsBuilding(false);
        setActiveTab('custom');
    };

    if (isBuilding) {
        return <TemplateBuilder onBack={() => setIsBuilding(false)} onSave={handleSaveTemplate} />;
    }

    // If a template is selected (either new or draft), show the editor
    if (selectedTemplate) {
        return (
            <DocumentEditor
                template={selectedTemplate}
                onBack={() => setSelectedTemplate(null)}
            />
        );
    }

    // Helper to find template details (supports system text and custom)
    const getTemplateDetails = (id: string, isCustom = false) => {
        if (isCustom) return customTemplates.find(t => t.id === id);
        return templates.find(t => t.id === id) || templates[0];
    };

    const resumeDraft = (draft: any) => {
        const tmpl = getTemplateDetails(draft.templateId, draft.isCustom);
        if (tmpl) {
            setSelectedTemplate({ ...tmpl, initialData: draft.data });
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-heading text-primary">
                        Documentation Center
                    </h2>
                    <p className="text-muted-foreground mt-2">
                        Generate contracts, agreements, and forms in seconds.
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <Button onClick={() => setIsBuilding(true)} className="bg-primary text-white shadow-lg hover:shadow-xl transition-all">
                        <Plus className="mr-2 h-4 w-4" /> New Template
                    </Button>
                    <div className="bg-gray-100 p-1 rounded-lg flex gap-1">
                        <button
                            onClick={() => setActiveTab('templates')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'templates' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Templates
                        </button>
                        <button
                            onClick={() => setActiveTab('custom')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'custom' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Custom
                        </button>
                        <button
                            onClick={() => setActiveTab('documents')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'documents' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            My Documents
                        </button>
                    </div>
                </div>
            </div>

            {activeTab === 'custom' ? (
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800">Custom Agency Templates</h3>
                    {customTemplates.length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed">
                            <p className="text-muted-foreground">No custom templates yet.</p>
                            <Button variant="link" onClick={() => setIsBuilding(true)}>Upload your first template</Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {customTemplates.map((template) => (
                                <Card key={template.id} className="hover:shadow-lg transition-all duration-300 group bg-white border-l-4 border-l-purple-500 hover:border-l-purple-600">
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-50 group-hover:bg-purple-100 transition-colors">
                                                    <LayoutTemplate className="h-6 w-6 text-purple-600" />
                                                </div>
                                                <div className="flex-1">
                                                    <CardTitle className="text-lg group-hover:text-purple-700 transition-colors">{template.name}</CardTitle>
                                                    <Badge variant="outline" className="mt-2">Custom</Badge>
                                                </div>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="mb-6 h-[40px]">
                                            {template.description}
                                        </CardDescription>
                                        <div className="flex gap-2">
                                            <Button
                                                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                                                onClick={() => setSelectedTemplate(template)}
                                            >
                                                <PenTool className="mr-2 h-4 w-4" />
                                                Use Template
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            ) : activeTab === 'documents' ? (
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800">Recent Drafts</h3>
                    {drafts.length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed">
                            <p className="text-muted-foreground">No saved documents found.</p>
                            <Button variant="link" onClick={() => setActiveTab('templates')}>Create your first document</Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {drafts.map((draft, i) => {
                                const tmpl = getTemplateDetails(draft.templateId, draft.isCustom);
                                const Icon = tmpl?.icon || FileText;
                                const isCustom = draft.isCustom;
                                return (
                                    <Card key={i} className={`hover:shadow-lg transition-all group bg-white border-l-4 hover:border-l-accent ${isCustom ? 'border-l-purple-200' : 'border-l-gray-200'}`}>
                                        <CardHeader className="pb-2">
                                            <div className="flex justify-between items-start">
                                                <div className="flex items-center gap-2">
                                                    <div className={`p-2 rounded-md ${isCustom ? 'bg-purple-50' : 'bg-primary/5'}`}>
                                                        {isCustom ? <LayoutTemplate className="h-5 w-5 text-purple-600" /> : <Icon className="h-5 w-5 text-primary" />}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold">{draft.data.projectName || "Untitled"}</h4>
                                                        <p className="text-xs text-muted-foreground">{tmpl?.name || "Unknown Template"}</p>
                                                    </div>
                                                </div>
                                                <Badge variant="outline" className="text-xs">Draft</Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-xs text-gray-400 mb-4">Last saved: {new Date(draft.savedAt).toLocaleDateString()}</p>
                                            <Button size="sm" variant="outline" className="w-full" onClick={() => resumeDraft(draft)}>
                                                <PenTool className="mr-2 h-3 w-3" />
                                                Resume Editing
                                            </Button>
                                        </CardContent>
                                    </Card>
                                )
                            })}
                        </div>
                    )}
                </div>
            ) : (
                /* Templates Section */
                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-semibold mb-4 text-gray-800">Smart Templates</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {templates.map((template) => {
                                const Icon = template.icon;
                                return (
                                    <Card key={template.id} className="hover:shadow-lg transition-all duration-300 group bg-white border-l-4 border-l-transparent hover:border-l-accent">
                                        <CardHeader>
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors">
                                                        <Icon className="h-6 w-6 text-primary" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <CardTitle className="text-lg group-hover:text-primary transition-colors">{template.name}</CardTitle>
                                                        <div className="flex gap-2 mt-2">
                                                            <Badge variant="secondary" className="bg-gray-100">{template.type}</Badge>
                                                            <Badge variant="outline">{template.language}</Badge>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <CardDescription className="mb-6 h-[40px]">
                                                {template.description}
                                            </CardDescription>
                                            <div className="flex gap-2">
                                                <Button
                                                    className="w-full bg-primary hover:bg-primary/90 text-white"
                                                    onClick={() => setSelectedTemplate(template)}
                                                >
                                                    <PenTool className="mr-2 h-4 w-4" />
                                                    Create Document
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                    {/* Forms Section */}
                    <div className="pt-8 border-t">
                        <h3 className="text-xl font-semibold mb-4 text-gray-800">Downloadable Forms</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {forms.map((form) => {
                                const Icon = form.icon;
                                return (
                                    <Card key={form.id} className="hover:shadow-md transition-shadow">
                                        <CardHeader className="pb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-md bg-gray-50 border">
                                                    <Icon className="h-5 w-5 text-gray-600" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-base">{form.name}</CardTitle>
                                                    <p className="text-xs text-muted-foreground mt-1">{form.category}</p>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="flex gap-2 items-center">
                                                <p className="text-sm text-gray-500 flex-1 truncate">{form.description}</p>
                                                <Button variant="outline" size="sm" className="h-8">
                                                    <Download className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
