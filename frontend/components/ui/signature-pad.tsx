"use client";

import React, { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Button } from "@/components/ui/button";
import { X, Eraser, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SignaturePadProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (signatureData: string) => void;
    title?: string;
}

export default function SignaturePad({ isOpen, onClose, onSave, title = "Sign Document" }: SignaturePadProps) {
    const sigCanvas = useRef<SignatureCanvas>(null);

    if (!isOpen) return null;

    const clear = () => sigCanvas.current?.clear();

    const save = () => {
        if (sigCanvas.current) {
            // Trim whitespace for cleaner storage
            const data = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
            onSave(data);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <Card className="w-full max-w-md mx-4 shadow-2xl animate-in zoom-in-95 duration-200">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle>{title}</CardTitle>
                    <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
                        <X className="h-4 w-4" />
                    </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-gray-500">Please draw your signature in the box below.</p>

                    <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-white transition-colors">
                        <SignatureCanvas
                            ref={sigCanvas}
                            penColor="black"
                            canvasProps={{
                                className: 'w-full h-40 rounded-lg cursor-crosshair'
                            }}
                            backgroundColor="rgba(0,0,0,0)"
                        />
                    </div>

                    <div className="flex justify-between gap-4 pt-2">
                        <Button variant="outline" onClick={clear} className="w-1/2">
                            <Eraser className="mr-2 h-4 w-4" />
                            Clear
                        </Button>
                        <Button onClick={save} className="w-1/2 bg-primary text-white hover:bg-primary/90">
                            <Check className="mr-2 h-4 w-4" />
                            Apply
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
