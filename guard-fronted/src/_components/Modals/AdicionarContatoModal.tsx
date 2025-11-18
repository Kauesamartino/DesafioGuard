"use client";

import { createContact } from "@/actions/contatosAction";
import { Button } from "../shared/Button";
import { TextField } from "../shared/TextField";
import { Modal } from "./Modal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AccountCircle } from "@mui/icons-material";

export function AdicionarContatoModal({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const [image, setImage] = useState<File | null>(null);

    const [nome, setNome] = useState("");
    const [telefone, setTelefone] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    async function handleSubmit(formData: FormData) {

        setLoading(true);

        const result = await createContact(formData);

        setLoading(false);

        if (result.success) {
            setNome("");
            setTelefone("");
            setEmail("");
            onClose();
            router.refresh();
        } else {
            alert(result.error?.join(", ") || "Erro ao salvar contato");
        }
    }


    return (
        <Modal open={open} onClose={onClose} title="Adicionar Contato">
            <form action={handleSubmit} className="flex flex-col mt-10">
                <div className="pb-2 border-b border-neutral-800 mb-4">
                    <div className="flex flex-col items-center mb-6">
                        <div className="bg-[#1B1B1B] rounded-3xl p-4">
                            <AccountCircle style={{ fontSize: 48 }} className="text-[#5E5E5E] bg-[#1B1B1B]" />
                        </div>
                        <Button type="button" className="flex flex-col justify-center border border-[#303030] bg-transparent mt-3 mb-3 max-w-36 max-h-12 text-sm font-semibold">+ Adicionar foto</Button>
                    </div>

                    <TextField
                        label="Nome"
                        name="nome"
                        type="text"
                        placeholder="Nome"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                    />

                    <TextField
                        label="Telefone"
                        name="telefone"
                        type="text"
                        placeholder="Telefone"
                        value={telefone}
                        onChange={e => setTelefone(e.target.value)}
                    />

                    <TextField
                        label="E-mail"
                        name="email"
                        type="email"
                        placeholder="E-mail"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </div>
                <div className="flex justify-end">
                    <Button
                        type="button"
                        className="bg-neutral-800 max-w-[100px] text-white font-semibold p-3 rounded-xl hover:bg-neutral-700 transition text-center rounded-lg mr-4"
                        onClick={onClose}
                    >
                        Cancelar
                    </Button>

                    <Button
                        type="submit"
                        className="bg-[#C4F120] max-w-[80px] self-end text-black font-semibold p-3 rounded-xl hover:bg-neutral-200 transition text-center rounded-lg"
                    >
                        {loading ? "Salvando..." : "Salvar"}
                    </Button>
                </div>

            </form>
        </Modal>
    );
}
