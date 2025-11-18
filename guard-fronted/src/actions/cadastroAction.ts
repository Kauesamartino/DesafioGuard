'use server';

import { redirect } from "next/navigation";

export async function cadastroAction(prevState: any, formData: FormData): Promise<any> {
    try {
        const username = formData.get("nome") as string;
        const email = formData.get("email") as string;
        const password = formData.get("senha") as string;
        const confirmarSenha = formData.get("confirmarSenha") as string;

        const errors: string[] = [];

        if (password.length < 8) {
            errors.push("A senha deve ter pelo menos 8 caracteres");
        }

        if (!/[0-9\W]/.test(password)) {
            errors.push("A senha deve conter um número ou símbolo");
        }

        if (password !== confirmarSenha) {
            errors.push("As senhas não coincidem");
        }

        if (errors.length > 0) {
            console.warn("Validação falhou:", errors);
            return {
                error: errors,
                success: false
            };
        }

        const response = await fetch(process.env.API_URL + "/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password }),
        });

        if (!response.ok) {
            const responseText = await response.text();
            return {
                error: ["Erro ao cadastrar usuário"],
                success: false
            };
        }

        redirect("/Login");

    } catch (error) {
        return {
            error: ["Erro ao cadastrar usuário"],
            success: false
        };
    }

}