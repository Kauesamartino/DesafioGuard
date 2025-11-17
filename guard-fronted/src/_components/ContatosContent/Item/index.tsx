import { LockKeyholeOpen, Pencil, Trash } from "lucide-react";
import Image from "next/image";

export interface Contato {
    id: string;
    nome: string;
    telefone: string;
    email: string;
    foto?: string;
}

export function Item({ contato }: { contato: Contato }) {
    return (
        <div className="w-full py-6 border-b border-neutral-800 flex items-center">
            <div className="flex items-center w-90 pl-4">
                {contato.foto ? (
                    <Image
                        src={contato.foto}
                        alt={contato.nome}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                    />
                ) : (
                    <div className="w-12 h-12 rounded-2xl bg-neutral-700 flex items-center justify-center">
                        <span className="text-neutral-300">{contato.nome.charAt(0)}</span>
                    </div>
                )}
                <div className="ml-4">
                    <p className="text-md font-normal text-[#E2E2E2]">{contato.nome}</p>
                </div>
            </div>

            <span className="text-md w-60 text-[#E2E2E2]">{contato.telefone}</span>

            <span className="text-md w-90 truncate text-[#E2E2E2]">
                {contato.email}
            </span>

            <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer">
                    <Pencil size={16} />
                    Editar
                </button>

                <button className="p-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer">
                    <Trash size={16} />
                </button>

                <button className="p-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer">
                    <LockKeyholeOpen size={16} />
                </button>
            </div>
        </div>
    );
}
