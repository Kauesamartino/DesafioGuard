'use client';

import Form from 'next/form'
import { Button } from '../shared/Button'
import { loginAction } from '@/actions/loginAction'
import { useActionState } from 'react';
import { LoginState } from '@/types/login';
import { TextField } from '../shared/TextField';

const initialState: LoginState = {
    error: null,
    success: false,
};

export function LoginForm() {

    const [state, formAction] = useActionState(loginAction, initialState);

    return (
        <Form action={formAction} className='flex flex-col'>
            <TextField
                label="E-mail"
                name="email"
                type="email"
                placeholder="E-mail"
                error={"Usuário ou senha incorretos" === state.error ? state.error : null}
            />

            <TextField
                label="Senha"
                name="password"
                type="password"
                placeholder="Senha"
                error={"Usuário ou senha incorretos" === state.error ? state.error : null}
            />

            <Button type="submit" className='bg-[#C4F120] text-md font-semibold text-[#111111] max-w-[150px] self-end'>Acessar conta</Button>
        </Form>
    )
}