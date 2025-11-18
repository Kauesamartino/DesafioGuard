import { LockKeyholeOpen } from "lucide-react"
import { Button } from "../shared/Button"
import { ContatosContent } from "../ContatosContent"
import { SearchForm } from "../SearchForm"
import { getAllContacts } from "@/actions/contatosAction";

export default async function ContatosList() {
    
    const contatos = await getAllContacts();

    return (
        <main className="m-20 ml-0 rounded-4xl bg-[#1B1B1B] w-[100%] py-12 px-16">
            <div className="flex justify-between items-center">
                <h1 className="text-[28px] font-bold">Lista de contatos</h1>
                <div className="flex gap-4 items-center">
                    <SearchForm />
                    <Button>+ Adicionar contato</Button>
                    <button className="p-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer">
                        <LockKeyholeOpen className="" />
                    </button>
                </div>
            </div>

            <div className="h-[100%]">
                <ContatosContent contatos={contatos} />
            </div>
        </main>
    )
}