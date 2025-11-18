import { Logo } from "@/_components/Logo";
import { CadastroForm } from "@/_components/CadastroForm";
import Link from "next/link";

const PageCadastro = () => {
  return (
    <div className="bg-[url('/background-login.png')] bg-cover bg-center h-screen w-full flex justify-between">
      <div className="pt-15 pl-30">
        <Logo />
      </div>
      <div className="flex flex-col w-[650px] bg-[#1B1B1B] px-25">
        <p className="self-end pt-10 pb-20 font-bold text-[#E2E2E2]">Ja tem uma conta?<Link href="/Login" className="text-[#C4F120]"> Acessar conta</Link></p>
        <div className="">
          <h1 className="text-3xl font-bold mb-16">Criar conta</h1>
          <CadastroForm />
        </div>
      </div>
    </div>
  );
};

export default PageCadastro;