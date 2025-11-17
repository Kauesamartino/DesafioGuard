import { ReactNode } from "react";

export const Button = ({children}: { children: ReactNode }) => {
    return (
        <button className="bg-[#303030] text-center font-semibold text-md style-normal py-4 w-full font-semibold cursor-pointer border-none hover:opacity-60 px-4 rounded-2xl">
            {children}
        </button>
    )
}