import Image from 'next/image';
import logo from '../Aside/Logo.png';
import { Sora } from "next/font/google";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"], // escolha os pesos que quer usar
});

export const Logo = () => {
    return (
        <div className="flex items-center gap-4">
            <Image 
                src={logo}
                alt="Logo"
            />
            <h1 className={`text-4xl font-extrabold text-white ${sora.className}`}>GUARD</h1>
        </div>
    )
}