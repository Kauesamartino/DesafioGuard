'use client';

import { useState } from "react";
import { ConfigEngine } from "../shared/icons/ConfigEngine"
import { Logout } from "../shared/icons/Logout"
import { ContatosIcon } from "../shared/icons/ContatosIcon"
import { usePathname, useRouter } from "next/navigation";
import { logoutAction } from "@/actions/loginAction";

export const AsideButtons = () => {
    const pathname = usePathname();
    const router = useRouter();

    const active = pathname === "/" ? "contatos" : "";

    const styleButton = "rounded-xl bg-[#1B1B1B] p-4 cursor-pointer transition-colors transition-transform duration-200 ease-out hover:bg-[#303030] hover:scale-105 hover:scale-[1.07] hover:shadow-lg hover:shadow-black/30";

    async function handleLogout() {
        await logoutAction();
        router.push("/Login");
    }

    return (
        <div className="flex flex-col gap-4">
            <div className={`${styleButton} ${active === "contatos" ? "bg-[#303030]" : ""}`} onClick={() => router.push("/")}>
                <ContatosIcon active={active === "contatos"}/>
            </div>
            <div className={styleButton} >
                <ConfigEngine active={false} />
            </div>
            <div className={`${styleButton}`} onClick={handleLogout}>
                <Logout />
            </div>
        </div>
    )
}