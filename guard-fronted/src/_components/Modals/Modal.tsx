"use client";

import { ReactNode } from "react";

export function Modal({
    open,
    onClose,
    children,
    title
}: {
    open: boolean;
    onClose: () => void;
    children: ReactNode;
    title: string;
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-[#111111] p-8 rounded-2xl shadow-xl w-[380px] relative">
                <div className="flex items-center justify-between mb-6 border-b border-neutral-800 pb-4">
                    {title && <h2 className="text-xl font-bold text-white">{title}</h2>}

                    <button
                        onClick={onClose}
                        className="text-neutral-400 hover:text-white transition cursor-pointer p-1 rounded-md"
                    >
                        ✕
                    </button>
                </div>
                <div className="">
                    {children}
                </div>
            </div>
        </div>
    );
}
