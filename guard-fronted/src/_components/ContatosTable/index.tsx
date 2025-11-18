import { useState } from "react";
import { Item, Contato } from "./Item";
import { EditarContatoModal } from "../Modals/EditarContatoModal";
import { DeletarContatoModal } from "../Modals/DeletarContatoModal";

interface ContatosTableProps {
  contatos: Contato[];
  onUnlock: () => void;
}

export const ContatosTable = ({ contatos, onUnlock }: ContatosTableProps) => {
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
    <div className="flex flex-col w-full h-full overflow-y-auto no-scrollbar">
      <div className="flex text-sm font-bold opacity-40 mb-2 px-4">
        <span className="w-90">NOME</span>
        <span className="w-60">TELEFONE</span>
        <span className="w-60">EMAIL</span>
      </div>

      <div className="w-full">
        {contatos.map((contato, index) => (
          <Item
            key={index}
            contato={contato}
            onEdit={abrirModalDeEdicao}
            onDelete={abrirModalDeExclusao}
            onUnlock={onUnlock}
          />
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
  );
};
