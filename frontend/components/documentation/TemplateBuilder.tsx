"use client";

import React, { useState, useRef } from 'react';
import { Rnd } from 'react-rnd';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Save, Upload, Plus, X, ArrowLeft, LayoutTemplate } from "lucide-react";
import { DOCUMENT_DICTIONARY } from '@/lib/document-templates';

// Available fields for mapping - simplified list for MVP
const MAPPABLE_FIELDS = [
    { label: "Tenant Name", value: "tenantName" },
    { label: "Tenant ID", value: "tenantID" },
    { label: "Tenant Phone", value: "tenantPhone" },
    { label: "Landlord Name", value: "landlordName" },
    { label: "Landlord ID", value: "landlordID" },
    { label: "Property Name", value: "projectName" },
    { label: "Unit Number", value: "unitNumber" },
    { label: "Address", value: "address" },
    { label: "Rent/Price", value: "price" },
    { label: "Contract Start", value: "startDate" },
    { label: "Contract End", value: "endDate" },
    { label: "Sign Date", value: "signDate" },
    { label: "Tenant Signature", value: "tenantSignature" },
    { label: "Landlord Signature", value: "landlordSignature" },
];

interface TemplateBuilderProps {
    onBack: () => void;
    onSave: (template: any) => void;
}

export default function TemplateBuilder({ onBack, onSave }: TemplateBuilderProps) {
    const [step, setStep] = useState<'upload' | 'map'>('upload');
    const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
    const [templateName, setTemplateName] = useState("");
    const [mappedFields, setMappedFields] = useState<any[]>([]);
    const [canvasSize, setCanvasSize] = useState({ width: 794, height: 1123 }); // A4 roughly at 96dpi

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setBackgroundImage(event.target.result as string);
                    setStep('map');
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const addField = () => {
        const newField = {
            id: Date.now().toString(),
            key: 'tenantName', // default
            x: 50,
            y: 50,
            width: 200,
            height: 30,
            label: "Tenant Name"
        };
        setMappedFields([...mappedFields, newField]);
    };

    const updateField = (id: string, updates: any) => {
        setMappedFields(fields => fields.map(f => f.id === id ? { ...f, ...updates } : f));
    };

    const removeField = (id: string) => {
        setMappedFields(fields => fields.filter(f => f.id !== id));
    };

    const handleSave = () => {
        if (!templateName) {
            alert("Please enter a template name");
            return;
        }
        const template = {
            id: `custom_${Date.now()}`,
            name: templateName,
            type: 'custom',
            isCustom: true,
            backgroundImage,
            fields: mappedFields,
            category: 'Custom',
            description: 'Custom uploaded template',
            language: 'TH/ENG', // simplified
            initialData: {} // Empty initial data
        };
        onSave(template);
    };

    if (step === 'upload') {
        return (
            <div className="max-w-xl mx-auto py-12">
                <Button variant="ghost" className="mb-4" onClick={onBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
                </Button>
                <Card className="border-dashed border-2 shadow-none bg-gray-50/50">
                    <CardContent className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                        <div className="p-4 bg-white rounded-full shadow-sm">
                            <Upload className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold font-heading">Upload Document Template</h3>
                            <p className="text-sm text-gray-500 max-w-xs mx-auto mt-2">
                                Upload an image (PNG/JPG) of your form. We'll help you make it editable.
                            </p>
                        </div>
                        <div className="mt-4">
                            <Label htmlFor="file-upload" className="cursor-pointer bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
                                Select File
                            </Label>
                            <Input
                                id="file-upload"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex h-[calc(100vh-100px)] gap-6">
            {/* Sidebar Controls */}
            <div className="w-80 flex flex-col gap-4 bg-white p-4 border rounded-lg h-full overflow-y-auto">
                <div className="space-y-4 border-b pb-4">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setStep('upload')}>
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h3 className="font-bold">Template Builder</h3>
                    </div>

                    <div className="space-y-1">
                        <Label>Template Name</Label>
                        <Input
                            value={templateName}
                            onChange={(e) => setTemplateName(e.target.value)}
                            placeholder="e.g. Agency Rental Contract"
                        />
                    </div>
                </div>

                <div className="flex-1 space-y-4">
                    <Button onClick={addField} className="w-full" variant="outline">
                        <Plus className="mr-2 h-4 w-4" /> Add Field
                    </Button>

                    <div className="space-y-2">
                        <Label className="text-xs text-gray-500 uppercase font-semibold">Mapped Fields ({mappedFields.length})</Label>
                        {mappedFields.map((field, i) => (
                            <div key={field.id} className="p-3 bg-gray-50 rounded border text-sm space-y-2 group hover:border-primary/50 transition-colors"
                                onMouseEnter={() => {
                                    // Highlight logic could go here
                                }}
                            >
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-xs">Field #{i + 1}</span>
                                    <Button variant="ghost" size="icon" className="h-6 w-6 text-red-400 hover:text-red-600" onClick={() => removeField(field.id)}>
                                        <X className="h-3 w-3" />
                                    </Button>
                                </div>
                                <Select
                                    value={field.key}
                                    onValueChange={(val: string) => {
                                        const label = MAPPABLE_FIELDS.find(f => f.value === val)?.label || val;
                                        updateField(field.id, { key: val, label });
                                    }}
                                >
                                    <SelectTrigger className="h-8">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {MAPPABLE_FIELDS.map(f => (
                                            <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        ))}
                    </div>
                </div>

                <Button size="lg" onClick={handleSave} className="w-full">
                    <Save className="mr-2 h-4 w-4" /> Save Template
                </Button>
            </div>

            {/* Canvas Area */}
            <div className="flex-1 bg-gray-100 p-8 rounded-lg overflow-auto border shadow-inner flex justify-center">
                <div
                    className="relative bg-white shadow-lg origin-top"
                    style={{
                        width: canvasSize.width,
                        height: canvasSize.height,
                        backgroundImage: `url(${backgroundImage})`,
                        backgroundSize: 'contain',
                        backgroundPosition: 'top center',
                        backgroundRepeat: 'no-repeat'
                    }}
                >
                    {mappedFields.map((field) => (
                        <Rnd
                            key={field.id}
                            size={{ width: field.width, height: field.height }}
                            position={{ x: field.x, y: field.y }}
                            onDragStop={(e, d) => {
                                updateField(field.id, { x: d.x, y: d.y });
                            }}
                            onResizeStop={(e, direction, ref, delta, position) => {
                                updateField(field.id, {
                                    width: parseInt(ref.style.width),
                                    height: parseInt(ref.style.height),
                                    ...position,
                                });
                            }}
                            bounds="parent"
                            className="bg-primary/20 border-2 border-primary hover:bg-primary/30 flex items-center justify-center group"
                        >
                            <div className="text-[10px] font-bold text-primary bg-white/80 px-1 rounded truncate max-w-full">
                                {field.label}
                            </div>
                        </Rnd>
                    ))}

                    {mappedFields.length === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="bg-black/50 text-white px-4 py-2 rounded-lg backdrop-blur-sm">
                                Drag "Add Field" to start mapping
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
