'use client';

import Form from "next/form";
import { TextField } from "../shared/TextField";
import { Button } from "../shared/Button";
import { useActionState, useState } from "react";
import { LoginState } from "@/types/login";
import { cadastroAction } from "@/actions/cadastroAction";
import { ValidationItem } from "../shared/ValidationItem";

const initialState: LoginState = {
    error: null,
    success: false,
};

export const CadastroForm = () => {

    const [state, formAction] = useActionState(cadastroAction, initialState);

    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");

    const regras = {
        tamanho: senha.length >= 8,
        numeroSimbolo: /[0-9\W]/.test(senha),
        senhasIguais: senha !== "" && confirmarSenha !== "" && senha === confirmarSenha
    }


    return (
        <Form action={formAction} className="flex flex-col">
            <TextField
                label="Nome"
                name="nome"
                type="text"
                placeholder="Nome"
            />

            <TextField
                label="E-mail"
                name="email"
                type="email"
                placeholder="E-mail"
            />

            <TextField
                label="Senha"
                name="senha"
                type="password"
                placeholder="Senha"
                onChange={(e: any) => setSenha(e.target.value)}
            />

            <TextField
                label="Confirmar Senha"
                name="confirmarSenha"
                type="password"
                placeholder="Confirmar Senha"
                onChange={(e: any) => setConfirmarSenha(e.target.value)}
            />

            <div className="mt-2 flex flex-col text-sm gap-2">
                <ValidationItem valid={regras.tamanho}>
                    Pelo menos 8 caracteres
                </ValidationItem>

                <ValidationItem valid={regras.numeroSimbolo}>
                    Contém um número ou símbolo
                </ValidationItem>

                <ValidationItem valid={regras.senhasIguais}>
                    As senhas devem ser iguais
                </ValidationItem>
            </div>

            <Button type="submit" className="bg-[#C4F120] text-md font-semibold text-[#111111] max-w-[150px] self-end mt-20">Criar conta</Button>
        </Form>
    )
}