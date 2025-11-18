'use client';

import Form from 'next/form'
import { Button } from '../shared/Button'
import { loginAction } from '@/actions/loginAction'
import { useActionState, useState } from 'react';
import { LoginState } from '@/types/login';
import { TextField } from '../shared/TextField';

const initialState: LoginState = {
    error: null,
    success: false,
};

export function LoginForm() {

    const [state, formAction] = useActionState(loginAction, initialState);
    const [nome, setNome] = useState("");
    const [password, setPassword] = useState("");

    return (
        <Form action={formAction} className='flex flex-col'>
            <TextField
                label="E-mail"
                name="email"
                type="email"
                placeholder="E-mail"
                value={nome}
                onChange={e => setNome(e.target.value)}
                error={"Usuário ou senha incorretos" === state.error ? state.error : null}
            />

            <TextField
                label="Senha"
                name="password"
                type="password"
                placeholder="Senha"
                value={password}
                onChange={e => setPassword(e.target.value)}
                error={"Usuário ou senha incorretos" === state.error ? state.error : null}
            />

            <Button type="submit" className='bg-[#C4F120] text-md font-semibold text-[#111111] max-w-[150px] self-end'>Acessar conta</Button>
        </Form>
    )
}