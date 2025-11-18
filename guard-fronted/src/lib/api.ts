"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function apiFetch(input: string, init: RequestInit = {}) {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    const headers = {
        ...(init.headers || {}),
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const url = input.startsWith("http")
        ? input
        : `${process.env.API_URL}${input.startsWith("/") ? "" : "/"}${input}`;

    console.log("🔗 [apiFetch] URL final:", url);

    const response = await fetch(url, {
        ...init,
        headers,
    });

    if (response.status === 401) {
        cookieStore.delete("token");

        redirect("/Login");
    }

    return response;
}
