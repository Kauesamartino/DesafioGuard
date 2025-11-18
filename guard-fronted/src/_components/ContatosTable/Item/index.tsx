import { LockKeyholeIcon, LockKeyholeOpen, Pencil, Trash } from "lucide-react";
import { formatPhoneValue } from "@/utils/formatPhoneValue";
import Image from "next/image";
import { useViewStore } from "@/hooks/useViewStore";
import { useState } from "react";

export interface Contato {
    id?: string;
    name: string;
    phone: string;
    email: string;
    image?: string;
}

export function Item({ contato, onEdit, onDelete, onUnlock }: { contato: Contato; onEdit: (contato: Contato) => void; onDelete: (contato: Contato) => void; onUnlock?: () => void }) {

    const masked = "********";

    const unlocked = useViewStore((state) => state.unlocked);
    const lock = useViewStore((state) => state.lock);

    const phone = unlocked ? contato.phone : masked;
    const email = unlocked ? contato.email : masked;


    return (
        <div className="w-full py-6 border-b border-neutral-800 flex items-center">
            <div className="flex items-center w-90 pl-4">
                {contato.image ? (
                    <Image
                        src={contato.image}
                        alt={contato.name}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                    />
                ) : (
                    <div className="w-12 h-12 rounded-2xl bg-neutral-700 flex items-center justify-center">
                        <span className="text-neutral-300">{contato.name.charAt(0)}</span>
                    </div>
                )}
                <div className="ml-4">
                    <p className="text-md font-normal text-[#E2E2E2]">{contato.name}</p>
                </div>
            </div>

            <span className="text-md w-60 text-[#E2E2E2]">{formatPhoneValue(phone)}</span>

            <span className="text-md w-90 truncate text-[#E2E2E2]">
                {email}
            </span>

            <div className="flex items-center gap-3">
                <button onClick={() => onEdit(contato)} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer">
                    <Pencil size={16} />
                    Editar
                </button>

                <button onClick={() => onDelete(contato)} className="p-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer">
                    <Trash size={16} />
                </button>

                <button
                    className="p-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer"
                    onClick={() => {
                        if (unlocked) lock();
                        else onUnlock?.(); 
                    }}
                >
                    {unlocked ? <LockKeyholeOpen size={16} /> : <LockKeyholeIcon size={16} />}
                </button>
            </div>
        </div>
    );
}
