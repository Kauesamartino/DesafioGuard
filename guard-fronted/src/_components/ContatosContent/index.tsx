import { NameFilter } from "../NameFilter"
import { Item, Contato } from "./Item"

export const ContatosContent = ({ contatos }: { contatos: Contato[] }) => {
    return (
        <div className="flex py-8 pb-14 gap-16 mr-16 h-[100%]">
            <NameFilter />
            <div className="flex flex-col w-full h-full overflow-y-auto no-scrollbar">
                <div className="">

                </div>

                <div className="flex text-sm font-bold opacity-40 mb-2">
                    <span className="w-90">NOME</span>
                    <span className="w-60">TELEFONE</span>
                    <span className="w-60">EMAIL</span>
                </div>
                <div className="w-full">
                    {contatos.map((contato, index) => (
                        <Item key={index} contato={contato} />
                    ))}
                </div>
            </div>
        </div>
    )
}