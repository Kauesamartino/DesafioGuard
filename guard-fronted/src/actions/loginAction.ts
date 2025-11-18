"use server";

import { cookies } from "next/headers";
import type { LoginState } from "@/types/login";
import { redirect } from "next/navigation";

export async function loginAction(prevState: any, formData: FormData): Promise<LoginState> {
    try {
        const email = formData.get("email");
        const password = formData.get("password");

        const response = await fetch(process.env.API_URL + "/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            return {
                error: "Usuário ou senha incorretos",
                success: false
            };
        }

        const header = response.headers.get("Authorization");

        if (!header?.startsWith("Bearer ")) {
            return { 
                error: "Token inválido na resposta",
                success: false
            };
        }

        const token = header.replace("Bearer ", "");

        (await cookies()).set("token", token, {
            httpOnly: true,
            secure: true,
            path: '/',
            maxAge: 60 * 60 * 24 * 7,
        })

        redirect('/');
    } catch (err) {
        return { error: "Erro inesperado no login", success: false };
    }
}
