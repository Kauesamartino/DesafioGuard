"use client";

import { useState, useEffect } from "react";
import { LockKeyholeIcon, LockKeyholeOpen } from "lucide-react";
import { Button } from "../shared/Button";
import { NameFilter } from "../NameFilter";
import { SearchForm } from "../SearchForm";
import { ContatosTable } from "../ContatosTable";
import { AdicionarContatoModal } from "../Modals/AdicionarContatoModal";
import { VisualizarInfoModal } from "../Modals/VisualizarInfoModal";
import { useViewStore } from "@/hooks/useViewStore";
import { getAllContacts } from "@/actions/contatosAction";
import { Contato } from "../ContatosTable/Item";

export function ContatosList() {
  const [allContacts, setAllContacts] = useState<Contato[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contato[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [openAdd, setOpenAdd] = useState(false);
  const [openPass, setOpenPass] = useState(false);
  const unlocked = useViewStore((state) => state.unlocked);
  const lock = useViewStore((state) => state.lock);

  useEffect(() => {
    async function fetchContacts() {
      const contacts = await getAllContacts();
      setAllContacts(contacts);
      setFilteredContacts(contacts);
    }
    fetchContacts();
  }, []);

  useEffect(() => {
    let filtered = allContacts;

    if (selectedLetter) {
      filtered = filtered.filter(c => c.name.toUpperCase().startsWith(selectedLetter));
    }

    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(lowerSearch) ||
        c.email.toLowerCase().includes(lowerSearch) ||
        c.phone.includes(searchTerm)
      );
    }

    setFilteredContacts(filtered);
  }, [allContacts, selectedLetter, searchTerm]);

  return (
    <main className="m-20 ml-0 rounded-4xl bg-[#1B1B1B] w-[100%] py-12 px-16">
      <VisualizarInfoModal open={openPass} onClose={() => setOpenPass(false)} />
      <AdicionarContatoModal open={openAdd} onClose={() => setOpenAdd(false)} />

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-[28px] font-bold">Lista de contatos</h1>

        <div className="flex gap-4 items-center">
          <SearchForm searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <Button className="w-auto px-6" onClick={() => setOpenAdd(true)}>+ Adicionar contato</Button>
          <button
            className="p-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer"
            onClick={() => {
              if (unlocked) lock();
              else setOpenPass(true);
            }}
          >
            {unlocked ? <LockKeyholeOpen /> : <LockKeyholeIcon /> }
          </button>
        </div>
      </div>

      <div className="flex gap-4 h-[100%] pb-22">
        <NameFilter selectedLetter={selectedLetter} setSelectedLetter={setSelectedLetter} />
        <div className="flex flex-col flex-grow">
          <div className="mb-4 px-4 py-2 bg-transparent text-white font-bold text-lg border-b border-[#303030]">
            {selectedLetter ? `${selectedLetter}` : ""}
          </div>
          <ContatosTable
            contatos={filteredContacts}
            onUnlock={() => setOpenPass(true)}
          />
        </div>
      </div>
    </main>
  );
}
