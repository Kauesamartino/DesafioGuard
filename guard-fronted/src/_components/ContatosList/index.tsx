"use client";

import { LockKeyholeOpen } from "lucide-react";
import { SearchForm } from "../SearchForm";
import { ContatosTable } from "../ContatosTable";
import { Button } from "../shared/Button";
import { useState } from "react";
import { AdicionarContatoModal } from "../Modals/AdicionarContatoModal";

export function ContatosList({ contatos }: { contatos: any[] }) {

  const [openAdd, setOpenAdd] = useState(false);
  
  return (
    <main className="m-20 ml-0 rounded-4xl bg-[#1B1B1B] w-[100%] py-12 px-16">

      <AdicionarContatoModal open={openAdd} onClose={() => setOpenAdd(false)} />

      <div className="flex justify-between items-center">
        <h1 className="text-[28px] font-bold">Lista de contatos</h1>

        <div className="flex gap-4 items-center">
          <SearchForm />
          <Button className="w-auto px-6" onClick={() => setOpenAdd(true)}>+ Adicionar contato</Button>
          <button className="p-2 rounded-lg bg-transparent border border-[#303030] hover:bg-neutral-700 transition cursor-pointer">
            <LockKeyholeOpen />
          </button>
        </div>
      </div>

      <div className="h-[100%]">
        <ContatosTable contatos={contatos} />
      </div>
    </main>
  );
}
