"use client";

import { Modal } from "./Modal";
import { Button } from "../shared/Button";
import { useState } from "react";
import { useViewStore } from "@/hooks/useViewStore";

interface Props {
    open: boolean;
    onClose: () => void;
}

export function VisualizarInfoModal({ open, onClose }: Props) {
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const unlock = useViewStore((state) => state.unlock);

    const VIEW_PASSWORD = process.env.NEXT_PUBLIC_VIEW_PASSWORD;

    function handleConfirm() {
        if (password === VIEW_PASSWORD) {
            unlock();
            onClose();
        } else {
            setError("Senha incorreta!");
        }
    }

    return (
        <Modal open={open} onClose={onClose} title="Desbloquear informações">
            <div className="flex flex-col items-center mt-6">

                <input
                    type="password"
                    placeholder="Digite a senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-neutral-800 p-3 rounded-xl w-full text-white outline-none"
                />

                {error && (
                    <p className="text-red-500 text-sm mt-2">{error}</p>
                )}

                <div className="flex justify-end mt-8 w-full">
                    <Button className="mr-3 bg-neutral-700" onClick={onClose}>
                        Cancelar
                    </Button>

                    <Button className="bg-green-600" onClick={handleConfirm}>
                        Confirmar
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
