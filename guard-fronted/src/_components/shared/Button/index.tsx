import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
}

export const Button = ({ children, className = "", onClick, ...rest }: ButtonProps) => {
    return (
        <button
            className={`bg-[#303030] text-center font-semibold text-md py-4 w-full cursor-pointer border-none hover:opacity-60 px-4 rounded-2xl ${className}`}
            onClick={onClick}
            {...rest}
            >
            {children}
        </button>
    )
}