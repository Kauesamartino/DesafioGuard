import Image from "next/image"
import Link from "next/link"
import logo from './Logo.png'
import { AsideButtons } from "../AsideButtons"
import { UserInfo } from "../UserInfo"

export const Aside = () => {
    return (
        <aside className="flex flex-col justify-between text-center items-center py-[50px] pl-8 pr-6 w-[160px] h-[100%]">
            <Link href="/">
                <Image 
                    src={logo}
                    alt="Logo"
                />
            </Link>
            <AsideButtons />
            <UserInfo />
        </aside>
    )
}