import { useState } from "react";
import { NameFilter } from "../NameFilter"
import { Item, Contato } from "./Item"
import { EditarContatoModal } from "../Modals/EditarContatoModal";
import { DeletarContatoModal } from "../Modals/DeletarContatoModal";

export const ContatosTable = ({ contatos }: { contatos: Contato[] }) => {

    const [openEditModal, setOpenEditModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedContato, setSelectedContato] = useState<Contato | null>(null);

    function abrirModalDeEdicao(contato: Contato) {
        setSelectedContato(contato);
        setOpenEditModal(true);
    }

    function abrirModalDeExclusao(contato: Contato) {
        setSelectedContato(contato);
        setOpenDeleteModal(true);
    }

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
                        <Item key={index} contato={contato} onEdit={abrirModalDeEdicao} onDelete={abrirModalDeExclusao}/>
                    ))}
                </div>
                <EditarContatoModal
                    open={openEditModal}
                    onClose={() => setOpenEditModal(false)}
                    contato={selectedContato}
                />
                <DeletarContatoModal
                    open={openDeleteModal}
                    onClose={() => setOpenDeleteModal(false)}
                    contato={selectedContato}
                />
            </div>
        </div>
    )
}