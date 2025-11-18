'use server';

import { cookies } from 'next/headers';

export async function findUserById(): Promise<{ user: any; error?: string[] }> {
  try {
    const token = (await cookies()).get('token')?.value;

    if (!token) {
      return { user: null, error: ['Token não encontrado'] };
    }

    const response = await fetch(`${process.env.API_URL}/users`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return { user: null, error: ['Erro ao buscar usuário'] };
    }

    const data = await response.json();
    return { user: data }; 

  } catch (err) {
    return { user: null, error: ['Erro inesperado ao buscar usuário'] };
  }
}
