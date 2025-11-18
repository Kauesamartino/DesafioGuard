"use server";

import { cookies } from "next/headers";

export async function apiFetch(input: string, init: RequestInit = {}) {
    const token = (await cookies()).get("token")?.value;

    const headers = {
        ...(init.headers || {}),
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const url = input.startsWith("http")
        ? input
        : `${process.env.API_URL}${input.startsWith("/") ? "" : "/"}${input}`;

    console.log("🔗 [apiFetch] URL final:", url);

    return fetch(url, {
        ...init,
        headers,
    });
}
