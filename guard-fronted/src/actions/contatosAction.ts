'use server';

import { Contato } from "@/_components/ContatosTable/Item";
import { apiFetch } from "@/lib/api";
import { cookies } from "next/dist/server/request/cookies";

export async function getAllContacts(): Promise<Contato[]> {

    const token = (await cookies()).get("token")?.value;

    try {
        const response = await apiFetch(process.env.API_URL + "/contacts", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
        });


        const results = await response.json();

        const data = results?.contacts ?? [];

        return data;
    } catch (error) {
        return [];
    }
}


export async function createContact(formData: FormData): Promise<{ success: boolean; error?: string[] }> {

    const token = (await cookies()).get("token")?.value;

    try {
        const name = formData.get("nome") as string;
        const phone = formData.get("telefone") as string;
        const email = formData.get("email") as string;

        const url = process.env.API_URL + "/contacts";

        const body = JSON.stringify({
            contact: {
                name, 
                phone, 
                email
            }
        });

        const response = await apiFetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body
        });

        let responseBody = null;
        try {
            responseBody = await response.json();
        } catch {
            console.warn("⚠️ Não foi possível fazer response.json()");
        }


        if (!response.ok) {
            return {
                error: ["Erro ao criar contato"],
                success: false
            };
        }

        return { success: true };

    } catch (error) {
        return {
            error: ["Erro ao criar contato"],
            success: false
        };
    }
}


export async function deleteContact(contactEmail: string): Promise<{ success: boolean; error?: string[] }> {
    const token = (await cookies()).get("token")?.value;

    try {
        const response = await apiFetch(`${process.env.API_URL}/contacts/${contactEmail}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
        });

        if (!response.ok) {
            return {
                error: ["Erro ao deletar contato"],
                success: false
            };
        }

        return { success: true };

    } catch (error) {
        return {
            error: ["Erro ao deletar contato"],
            success: false
        };
    }
}

export async function updateContact(contactEmail: string, formData: FormData): Promise<{ success: boolean; error?: string[] }> {
    try {
        const name = formData.get("nome") as string;
        const phone = formData.get("telefone") as string;
        const email = formData.get("email") as string;

        const response = await apiFetch(`${process.env.API_URL}/contacts/${contactEmail}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contact: {
                name, 
                phone, 
                email
                }
            }),
        });

        if (!response.ok) {
            return {
                error: ["Erro ao atualizar contato"],
                success: false
            };
        }

        return { success: true };

    } catch (error) {
        return {
            error: ["Erro ao atualizar contato"],
            success: false
        };
    }
}