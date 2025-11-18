'use client';

import { useState } from "react";
import { AlertCircle } from "lucide-react";

interface TextFieldProps {
    label: string;
    name: string;
    type?: string;
    placeholder?: string;
    value?: string;
    error?: string | null;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function TextField({
    label,
    name,
    type = "text",
    placeholder,
    value,
    error,
    onChange
}: TextFieldProps) {

    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className="flex flex-col gap-1 w-full mb-6">
            <label className="text-sm font-semibold text-white">{label}</label>

            <div
                className={`
          w-full px-4 py-3 rounded-xl border transition-colors duration-200 
          bg-[#1B1B1B] text-white
          ${error
                        ? "border-red-500"
                        : isFocused
                            ? "border-[#C4F120]"
                            : "border-[#3D3D3D]"
                    }
          ${!error && !isFocused ? "hover:border-white/50" : ""}
        `}
            >
                <input
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="w-full placeholder-neutral-500 border-none focus:outline-none bg-transparent"
                    onChange={onChange}
                />
            </div>

            {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                </div>
            )}
        </div>
    );
}
