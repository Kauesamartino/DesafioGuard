"use client";

import { deleteContact } from "@/actions/contatosAction";
import { Button } from "../shared/Button";
import { Modal } from "./Modal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AccountCircle } from "@mui/icons-material";

interface DeletarContatoModalProps {
    open: boolean;
    onClose: () => void;
    contato: {
        name: string;
        email: string;
        image?: string | null;
    } | null;
}

export function DeletarContatoModal({ open, onClose, contato }: DeletarContatoModalProps) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleDelete() {
        if (!contato) return;

        setLoading(true);

        const response = await deleteContact(contato.email);

        setLoading(false);

        if (response.success) {
            onClose();
            router.refresh();
        } else {
            alert(response.error || "Erro ao deletar contato");
        }
    }

    return (
        <Modal open={open} onClose={onClose} title="Deletar Contato">
            <div className="flex flex-col items-center mt-8 mb-6">

                <div className="bg-[#1B1B1B] rounded-3xl p-4">
                    <AccountCircle style={{ fontSize: 48 }} className="text-[#5E5E5E]" />
                </div>

                <p className="text-neutral-300 text-center mt-6">
                    Tem certeza que deseja excluir o contato <br />
                    <span className="text-white font-semibold">{contato?.name}</span>?
                </p>
            </div>

            <div className="flex justify-end mt-10">
                <Button
                    type="button"
                    onClick={onClose}
                    className="bg-neutral-800 max-w-[100px] text-white font-semibold p-3 rounded-xl hover:bg-neutral-700 transition mr-4"
                >
                    Cancelar
                </Button>

                <Button
                    type="button"
                    onClick={handleDelete}
                    className="bg-red-600 max-w-[100px] text-white font-semibold p-3 rounded-xl hover:bg-red-700 transition"
                >
                    {loading ? "Excluindo..." : "Excluir"}
                </Button>
            </div>
        </Modal>
    );
}
