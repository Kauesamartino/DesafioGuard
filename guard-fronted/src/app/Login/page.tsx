import { Logo } from "@/_components/Logo";
import { LoginForm } from "@/_components/LoginForm";
import Link from "next/link";

const PageLogin = () => {
  return (
    <div className="bg-[url('/background-login.png')] bg-cover bg-center h-screen w-full flex justify-between">
        <div className="pt-15 pl-30">
            <Logo />
        </div>

        <div className="flex flex-col w-[650px] bg-[#1B1B1B] px-25">
          <p className="self-end pt-16 pb-50 font-bold text-[#E2E2E2]">Não tem uma conta?<Link href="/Cadastro"><span className="text-[#C4F120]"> Criar conta</span></Link></p>
          <div className="">
            <h1 className="text-3xl font-bold mb-6">Acessar conta</h1>
            <LoginForm />
          </div>
        </div>
    </div>
  );
};

export default PageLogin;
