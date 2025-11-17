'use client';

import { useState } from "react";
import { ConfigEngine } from "../shared/icons/ConfigEngine"
import { Logout } from "../shared/icons/Logout"
import { ContatosIcon } from "../shared/icons/ContatosIcon"

export const AsideButtons = () => {
    const [active, setActive] = useState<string | null>(null);

    const styleButton = "rounded-xl bg-[#1B1B1B] p-4 cursor-pointer transition-colors transition-transform duration-200 ease-out hover:bg-[#303030] hover:scale-105 hover:scale-[1.07] hover:shadow-lg hover:shadow-black/30";

    return (
        <div className="flex flex-col gap-4">
            <div className={`${styleButton} ${active === "contatos" ? "bg-[#303030]" : ""}`} onClick={() => setActive("contatos")}>
                <ContatosIcon active={active === "contatos"}/>
            </div>
            <div className={`${styleButton} ${active === "config" ? "bg-[#303030]" : ""}`} onClick={() => setActive("config")}>
                <ConfigEngine active={active === "config"} />
            </div>
            <div className={`${styleButton}`}>
                <Logout />
            </div>
        </div>
    )
}