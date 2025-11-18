'use server';

import { redirect } from "next/navigation";

export async function cadastroAction(prevState: any, formData: FormData): Promise<any> {
    try {
        const nome = formData.get("nome") as string;
        const email = formData.get("email") as string;
        const senha = formData.get("senha") as string;
        const confirmarSenha = formData.get("confirmarSenha") as string;

        const errors: string[] = [];

        if (senha.length < 8) {
            errors.push("A senha deve ter pelo menos 8 caracteres");
        }

        if (!/[0-9\W]/.test(senha)) {
            errors.push("A senha deve conter um número ou símbolo");
        }

        if (senha !== confirmarSenha) {
            errors.push("As senhas não coincidem");
        }

        if (errors.length > 0) {
            return {
                error: errors,
                success: false
            };
        }

        const response = await fetch(process.env.API_URL + "/cadastro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, email, senha }),
        });

        if (!response.ok) {
            return {
                error: ["Erro ao cadastrar usuário"],
                success: false
            };
        }

        redirect("/login");

    } catch (error) {
        return {
            error: ["Erro ao cadastrar usuário"],
            success: false
        };
    }
}
