'use server';

import { LoginState } from "@/types/login";
import { cookies } from "next/headers";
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

        const data = await response.json();


        const token = data?.user?.token;

        if (!token) {
            return {
                error: "Token inválido",
                success: false
            };
        }
        (await cookies()).set("token", token, {
            httpOnly: true,
            secure: true,
            path: '/',
            maxAge: 60 * 60 * 24 * 7,
        });



    } catch (err) {
        return { error: "Erro inesperado no login", success: false };
    }
    redirect('/');
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("token");
}
