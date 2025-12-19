"use client";

import React, { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger
} from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Printer, Save, Globe, RotateCcw, PenTool, AlertTriangle } from "lucide-react";
import DocumentPreview from './DocumentPreview';
import SignaturePad from "@/components/ui/signature-pad";
import { DocumentData, initialDocumentData, mockProperties, mockClients } from '@/lib/document-templates';

interface DocumentEditorProps {
    template: any;
    onBack: () => void;
}

export default function DocumentEditor({ template, onBack }: DocumentEditorProps) {
    const [formData, setFormData] = useState<DocumentData>(template.initialData || initialDocumentData);
    const [language, setLanguage] = useState<'EN' | 'TH'>('EN');
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Signature State
    const [isSignatureOpen, setIsSignatureOpen] = useState(false);
    const [activeSignatureField, setActiveSignatureField] = useState<keyof DocumentData | null>(null);

    const contentRef = useRef<HTMLDivElement>(null);

    const openSignature = (field: keyof DocumentData) => {
        setActiveSignatureField(field);
        setIsSignatureOpen(true);
    };

    const handleSignatureSave = (dataUrl: string) => {
        if (activeSignatureField) {
            setFormData(prev => ({ ...prev, [activeSignatureField]: dataUrl }));
        }
        setIsSignatureOpen(false);
        setActiveSignatureField(null);
    };

    // Helpers
    const formatMoney = (val: string | number): string => {
        if (!val) return '';
        const num = typeof val === 'string' ? parseFloat(val.replace(/,/g, '')) : val;
        if (isNaN(num)) return '';
        return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);
    };

    const stripMoney = (val: string): string => {
        return val.replace(/,/g, '');
    };

    // Commission Auto-Calc
    React.useEffect(() => {
        if (formData.price) {
            const priceStr = formData.price.toString().replace(/,/g, '');
            const price = parseFloat(priceStr);
            const rate = parseFloat(formData.commissionRate || '3');

            if (!isNaN(price) && !isNaN(rate)) {
                const commission = (price * (rate / 100));
                const formatted = formatMoney(commission);

                setFormData((prev: any) => {
                    if (prev.commissionAmount !== formatted) {
                        return { ...prev, commissionAmount: formatted };
                    }
                    return prev;
                });
            }
        }
    }, [formData.price, formData.commissionRate]);

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: `${template.name} - ${formData.projectName || 'Draft'}`,
    });

    const handlePropertySelect = (propertyId: string) => {
        const property = mockProperties.find(p => p.id === propertyId);
        if (property) {
            setFormData(prev => ({
                ...prev,
                projectName: property.name,
                unitNumber: property.unit,
                address: property.address,
                sizeSqM: property.size,
                bedrooms: property.bed,
                bathrooms: property.bath,
                price: property.price ? formatMoney(property.price) : ''
            }));
        }
    };

    const handleClientSelect = (clientId: string, type: 'tenant' | 'landlord') => {
        const client = mockClients.find(c => c.id === clientId);
        if (client) {
            if (type === 'tenant') {
                setFormData(prev => ({
                    ...prev,
                    tenantName: client.name,
                    tenantNationality: client.nationality,
                    tenantID: client.idNumber,
                    tenantPhone: client.phone,
                    tenantEmail: client.email
                }));
            } else {
                setFormData(prev => ({
                    ...prev,
                    landlordName: client.name,
                    landlordNationality: client.nationality,
                    landlordID: client.idNumber,
                    landlordPhone: client.phone,
                    landlordEmail: client.email,
                    landlordBankDetails: client.bankDetails
                }));
            }
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // Strict number input handler
    const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        // Allow digits, comma, dot
        if (value === '' || /^[\d,]*\.?\d*$/.test(value)) {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleMoneyFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (value) {
            setFormData(prev => ({ ...prev, [name]: stripMoney(value) }));
        }
    };

    const handleMoneyBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (value) {
            setFormData(prev => ({ ...prev, [name]: formatMoney(value) }));
        }
    };

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Date Logic Validation
        if (name === 'endDate' && formData.startDate) {
            if (new Date(value) < new Date(formData.startDate)) {
                setErrors(prev => ({ ...prev, endDate: "End date cannot be before Start date" }));
            } else {
                setErrors(prev => ({ ...prev, endDate: '' }));
            }
        }
        if (name === 'startDate' && formData.endDate) {
            if (new Date(formData.endDate) < new Date(value)) {
                setErrors(prev => ({ ...prev, endDate: "End date cannot be before Start date" }));
            } else {
                setErrors(prev => ({ ...prev, endDate: '' }));
            }
        }
    };

    const resetField = (fieldName: keyof DocumentData) => {
        setFormData(prev => ({ ...prev, [fieldName]: "" }));
    }

    const saveDraft = () => {
        const draft = {
            templateId: template.id,
            data: formData,
            savedAt: new Date().toISOString()
        };
        const existingDrafts = JSON.parse(localStorage.getItem('urbanKey_drafts') || '[]');
        existingDrafts.push(draft);
        localStorage.setItem('urbanKey_drafts', JSON.stringify(existingDrafts));
        alert(`Draft saved! (${formData.projectName || 'Untitled'})`);
    };

    const validateExport = (): boolean => {
        const newErrors: Record<string, string> = {};
        let isValid = true;

        // Required fields check (example)
        if (!formData.price || formData.price === '0.00' || formData.price === '0') {
            newErrors.price = "Price is required.";
            isValid = false;
        }
        if (!formData.tenantName && !formData.landlordName) {
            // newErrors.names = "Parties required"; // Optional strictness
        }
        if (errors.endDate) isValid = false;

        setErrors(newErrors);
        return isValid;
    };

    const handlePrintWrapper = () => {
        if (validateExport()) {
            handlePrint();
        } else {
            alert("Please fix validation errors before exporting.");
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-100px)]">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 bg-white p-4 rounded-lg border shadow-sm">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" onClick={onBack}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                    </Button>
                    <h2 className="text-xl font-bold text-primary">{template.name}</h2>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center bg-gray-100 rounded-md p-1 mr-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 px-2 ${language === 'EN' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            onClick={() => setLanguage('EN')}
                        >EN</Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 px-2 ${language === 'TH' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            onClick={() => setLanguage('TH')}
                        >TH</Button>
                    </div>

                    <Button variant="outline" size="sm" onClick={saveDraft}>
                        <Save className="mr-2 h-4 w-4" />
                        Save Draft
                    </Button>
                    <Button size="sm" onClick={handlePrintWrapper}>
                        <Printer className="mr-2 h-4 w-4" />
                        Export PDF
                    </Button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 h-full overflow-hidden">
                {/* Editor Sidebar */}
                <div className="w-full lg:w-1/3 overflow-y-auto pr-2 pb-20 scrollbar-hide">
                    <Card className="border-none shadow-none bg-transparent">
                        <CardHeader className="px-0 pt-0">
                            <CardTitle>Edit Document Form</CardTitle>
                            <CardDescription>All fields are editable and update the preview.</CardDescription>
                        </CardHeader>
                        <CardContent className="px-0 space-y-4">

                            <Accordion type="multiple" defaultValue={["property", "period", "tenant", "landlord"]} className="w-full">

                                {/* 1. Property Section */}
                                <AccordionItem value="property" className="border rounded-lg bg-white mb-4 px-4">
                                    <AccordionTrigger className="hover:no-underline py-3 font-semibold text-primary">
                                        1. Property Information
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-2">
                                        <div className="space-y-2">
                                            <Label className="text-xs text-muted-foreground">Auto-fill from System</Label>
                                            <Select onValueChange={handlePropertySelect}>
                                                <SelectTrigger><SelectValue placeholder="Select Property..." /></SelectTrigger>
                                                <SelectContent>
                                                    {mockProperties.map(p => (
                                                        <SelectItem key={p.id} value={p.id}>{p.name} ({p.unit})</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="grid gap-3 border-t pt-3">
                                            <div className="space-y-1">
                                                <Label>Project Name</Label>
                                                <Input name="projectName" value={formData.projectName} onChange={handleChange} />
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1"><Label>Unit No</Label><Input name="unitNumber" value={formData.unitNumber} onChange={handleChange} /></div>
                                                <div className="space-y-1"><Label>Size (sqm)</Label><Input name="sizeSqM" value={formData.sizeSqM} onChange={handleNumberChange} /></div>
                                            </div>
                                            <div className="space-y-1">
                                                <Label>Address</Label>
                                                <Input name="address" value={formData.address} onChange={handleChange} />
                                            </div>
                                            <div className="space-y-1">
                                                <Label>{formData.price && template.type !== 'buy' ? 'Rent Price' : 'Selling Price'}</Label>
                                                <div className="relative">
                                                    <Input
                                                        name="price"
                                                        value={formData.price}
                                                        onChange={handleNumberChange}
                                                        onFocus={handleMoneyFocus}
                                                        onBlur={handleMoneyBlur}
                                                        className={errors.price ? "border-red-500 pr-12" : "pr-12"}
                                                    />
                                                    <span className="absolute right-3 top-2.5 text-xs text-muted-foreground font-semibold">THB</span>
                                                </div>
                                                {errors.price && <p className="text-xs text-red-500">{errors.price}</p>}
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 2. Tenant / Buyer Section */}
                                <AccordionItem value="tenant" className="border rounded-lg bg-white mb-4 px-4">
                                    <AccordionTrigger className="hover:no-underline py-3 font-semibold text-primary">
                                        2. {template.type === 'buy' ? 'Buyer Information' : 'Tenant Information'}
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-2">
                                        <div className="space-y-2">
                                            <Label className="text-xs text-muted-foreground">Auto-fill from Contacts</Label>
                                            <Select onValueChange={(val: string) => handleClientSelect(val, 'tenant')}>
                                                <SelectTrigger><SelectValue placeholder="Select Contact..." /></SelectTrigger>
                                                <SelectContent>
                                                    {mockClients.filter(c => c.role === 'Tenant' || c.role === 'Buyer').map(c => (
                                                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="grid gap-3 border-t pt-3">
                                            <div className="space-y-1">
                                                <Label>Full Name</Label>
                                                <Input name="tenantName" value={formData.tenantName || ''} onChange={handleChange} />
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1"><Label>Nationality</Label><Input name="tenantNationality" value={formData.tenantNationality || ''} onChange={handleChange} /></div>
                                                <div className="space-y-1"><Label>ID / Passport</Label><Input name="tenantID" value={formData.tenantID || ''} onChange={handleChange} /></div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1"><Label>Phone</Label><Input name="tenantPhone" value={formData.tenantPhone || ''} onChange={handleChange} /></div>
                                                <div className="space-y-1"><Label>Email</Label><Input name="tenantEmail" value={formData.tenantEmail || ''} onChange={handleChange} /></div>
                                            </div>

                                            <div className="mt-2 pt-2 border-t flex justify-end">
                                                {formData.tenantSignature ? (
                                                    <div className="flex items-center gap-2 text-green-600 border px-2 py-1 rounded bg-green-50">
                                                        <span className="text-xs font-semibold">Signed</span>
                                                        <Button variant="ghost" size="sm" onClick={() => setFormData(prev => ({ ...prev, tenantSignature: undefined }))} className="h-6 w-6 p-0 text-red-500 hover:text-red-700">×</Button>
                                                    </div>
                                                ) : (
                                                    <Button type="button" variant="outline" size="sm" onClick={() => openSignature('tenantSignature')}>
                                                        <PenTool className="mr-2 h-3 w-3" /> Sign
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 3. Landlord / Seller Section */}
                                <AccordionItem value="landlord" className="border rounded-lg bg-white mb-4 px-4">
                                    <AccordionTrigger className="hover:no-underline py-3 font-semibold text-primary">
                                        3. {template.type === 'buy' ? 'Seller Information' : 'Landlord Information'}
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-2">
                                        <div className="space-y-2">
                                            <Label className="text-xs text-muted-foreground">Auto-fill from Contacts</Label>
                                            <Select onValueChange={(val: string) => handleClientSelect(val, 'landlord')}>
                                                <SelectTrigger><SelectValue placeholder="Select Contact..." /></SelectTrigger>
                                                <SelectContent>
                                                    {mockClients.filter(c => c.role === 'Landlord' || c.role === 'Seller').map(c => (
                                                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="grid gap-3 border-t pt-3">
                                            <div className="space-y-1">
                                                <Label>Full Name</Label>
                                                <Input name="landlordName" value={formData.landlordName || ''} onChange={handleChange} />
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1"><Label>Nationality</Label><Input name="landlordNationality" value={formData.landlordNationality || ''} onChange={handleChange} /></div>
                                                <div className="space-y-1"><Label>ID / Passport</Label><Input name="landlordID" value={formData.landlordID || ''} onChange={handleChange} /></div>
                                            </div>
                                            <div className="space-y-1">
                                                <Label>Bank Details (Optional)</Label>
                                                <Input name="landlordBankDetails" placeholder="Bank Name, Account No." value={formData.landlordBankDetails || ''} onChange={handleChange} />
                                            </div>

                                            <div className="mt-2 pt-2 border-t flex justify-end">
                                                {formData.landlordSignature ? (
                                                    <div className="flex items-center gap-2 text-green-600 border px-2 py-1 rounded bg-green-50">
                                                        <span className="text-xs font-semibold">Signed</span>
                                                        <Button variant="ghost" size="sm" onClick={() => setFormData(prev => ({ ...prev, landlordSignature: undefined }))} className="h-6 w-6 p-0 text-red-500 hover:text-red-700">×</Button>
                                                    </div>
                                                ) : (
                                                    <Button type="button" variant="outline" size="sm" onClick={() => openSignature('landlordSignature')}>
                                                        <PenTool className="mr-2 h-3 w-3" /> Sign
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 4. Deal Terms */}
                                <AccordionItem value="terms" className="border rounded-lg bg-white mb-4 px-4">
                                    <AccordionTrigger className="hover:no-underline py-3 font-semibold text-primary">4. Deal Terms & Dates</AccordionTrigger>
                                    <AccordionContent className="space-y-3 pt-2">
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="space-y-1"><Label>Contract Start</Label><Input type="date" name="startDate" value={formData.startDate} onChange={handleDateChange} /></div>
                                            <div className="space-y-1">
                                                <Label>Contract End</Label>
                                                <Input type="date" name="endDate" value={formData.endDate || ''} onChange={handleDateChange} className={errors.endDate ? "border-red-500" : ""} />
                                                {errors.endDate && <p className="text-xs text-red-500">{errors.endDate}</p>}
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="space-y-1"><Label>Sign Date</Label><Input type="date" name="signDate" value={formData.signDate} onChange={handleChange} /></div>
                                            <div className="space-y-1">
                                                <Label>Deposit (THB)</Label>
                                                <Input
                                                    name="deposit"
                                                    value={formData.deposit || ''}
                                                    onChange={handleNumberChange}
                                                    onFocus={handleMoneyFocus}
                                                    onBlur={handleMoneyBlur}
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <Label>Special Conditions / Notes</Label>
                                            <Textarea name="specialConditions" placeholder="Enter any extra clauses..." value={formData.specialConditions || ''} onChange={handleChange} />
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 5. Agent & Commission (Conditionally shown) */}
                                {(template.type === 'commission' || template.type === 'buy' || template.type === 'rent') && (
                                    <AccordionItem value="agent" className="border rounded-lg bg-white mb-4 px-4">
                                        <AccordionTrigger className="hover:no-underline py-3 font-semibold text-primary">5. Agent & Commission</AccordionTrigger>
                                        <AccordionContent className="space-y-3 pt-2">
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1"><Label>Agent Name</Label><Input name="agentName" value={formData.agentName || ''} onChange={handleChange} /></div>
                                                <div className="space-y-1"><Label>Agency</Label><Input name="agencyName" value={formData.agencyName || ''} onChange={handleChange} /></div>
                                            </div>
                                            <div className="p-3 bg-yellow-50 rounded border border-yellow-200 mt-2">
                                                <div className="grid grid-cols-2 gap-2">
                                                    <div className="space-y-1"><Label>Comm. Rate (%)</Label><Input name="commissionRate" value={formData.commissionRate || '3'} onChange={handleNumberChange} /></div>
                                                    <div className="space-y-1">
                                                        <Label>Comm. Amount</Label>
                                                        <Input
                                                            name="commissionAmount"
                                                            value={formData.commissionAmount || ''}
                                                            onChange={handleNumberChange}
                                                            onFocus={handleMoneyFocus}
                                                            onBlur={handleMoneyBlur}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mt-2 pt-2 border-t border-yellow-200 flex justify-end">
                                                    {formData.agentSignature ? (
                                                        <div className="flex items-center gap-2 text-green-600 border px-2 py-1 rounded bg-green-50">
                                                            <span className="text-xs font-semibold">Signed</span>
                                                            <Button variant="ghost" size="sm" onClick={() => setFormData(prev => ({ ...prev, agentSignature: undefined }))} className="h-6 w-6 p-0 text-red-500 hover:text-red-700">×</Button>
                                                        </div>
                                                    ) : (
                                                        <Button type="button" variant="outline" size="sm" onClick={() => openSignature('agentSignature')}>
                                                            <PenTool className="mr-2 h-3 w-3" /> Sign
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                )}

                            </Accordion>

                        </CardContent>
                    </Card>
                </div>

                {/* Preview Area */}
                <div className="w-full lg:w-2/3 bg-gray-100 p-8 rounded-lg overflow-y-auto flex justify-center border shadow-inner">
                    <div className="transform scale-90 origin-top">
                        <DocumentPreview
                            ref={contentRef}
                            data={formData}
                            templateType={template.type}
                            template={template}
                            language={language}
                        />
                    </div>
                </div>
            </div>

            <SignaturePad
                isOpen={isSignatureOpen}
                onClose={() => setIsSignatureOpen(false)}
                onSave={handleSignatureSave}
                title={activeSignatureField === 'tenantSignature' ? `Sign as Tenant/Buyer` : (activeSignatureField === 'landlordSignature' ? `Sign as Landlord/Seller` : 'Sign as Agent')}
            />
        </div>
    );
}
