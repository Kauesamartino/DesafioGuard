import { LockKeyholeOpen } from "lucide-react"
import { Button } from "../shared/Button"
import { ContatosContent } from "../ContatosContent"
import { Contato } from "../ContatosContent/Item"
import { NameFilter } from "../NameFilter"
import { SearchForm } from "../SearchForm"

export const ContatosList = () => {

    const contatos: Contato[] = [
        {
            id: '1',
            nome: 'João Silva',
            telefone: '(11) 91234-5678',
            email: 'joao.silva@example.com',
        },
        {
            id: '2',
            nome: 'Maria Oliveira',
            telefone: '(21) 99876-5432',
            email: 'maria.oliveira@example.com',
        },
    ]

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