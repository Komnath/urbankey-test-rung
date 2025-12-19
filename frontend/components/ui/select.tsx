
"use client";

import * as React from "react"
import { cn } from "@/lib/utils"
// import { ChevronDown } from "lucide-react"

// Simple Context to share state
const SelectContext = React.createContext<{
    value: string;
    onValueChange: (value: string) => void;
    open: boolean;
    setOpen: (open: boolean) => void;
} | null>(null);

export function Select({ children, onValueChange, defaultValue }: any) {
    const [value, setValue] = React.useState(defaultValue || "");
    const [open, setOpen] = React.useState(false);

    const handleValueChange = (val: string) => {
        setValue(val);
        setOpen(false);
        if (onValueChange) onValueChange(val);
    };

    return (
        <SelectContext.Provider value={{ value, onValueChange: handleValueChange, open, setOpen }}>
            <div className="relative">{children}</div>
        </SelectContext.Provider>
    );
}

export function SelectTrigger({ children, className }: any) {
    const context = React.useContext(SelectContext);
    return (
        <button
            type="button"
            onClick={() => context?.setOpen(!context.open)}
            className={cn(
                "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
        >
            {children}
            {/* <ChevronDown className="h-4 w-4 opacity-50" /> */}
            <span className="h-4 w-4 opacity-50">▼</span>
        </button>
    );
}

export function SelectValue({ placeholder }: any) {
    const context = React.useContext(SelectContext);
    // This is a simplification. In a real Select, we'd look up the label for the value.
    // For now, we trust the user sees the change in the form or we just show the value/placeholder.
    // To show the 'label' we would need to register items. 
    // For this prototype, showing selected value ID might be enough or we fix logic later.
    // Actually, let's just let the parent handle display if needed, but commonly SelectValue shows the label.
    // We will render placeholder if empty.

    return <span>{context?.value ? "Selected" : placeholder}</span>;
}

export function SelectContent({ children, className }: any) {
    const context = React.useContext(SelectContext);
    if (!context?.open) return null;

    return (
        <div className={cn(
            "absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md animate-in fade-in-80 w-full mt-1",
            className
        )}>
            <div className="p-1">{children}</div>
        </div>
    );
}

export function SelectItem({ children, value, className }: any) {
    const context = React.useContext(SelectContext);
    return (
        <div
            onClick={() => context?.onValueChange(value)}
            className={cn(
                "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground cursor-pointer focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
                className
            )}
        >
            {/* Indicator could go here */}
            {children}
        </div>
    );
}
