import { Aside } from "@/_components/Aside";
import { ContatosList } from "@/_components/ContatosList";
import { getAllContacts } from "@/actions/contatosAction";

export default async function Home() {

  const contatos = await getAllContacts();
  
  return (
    <main className="h-[100vh] flex gap-16">
      <Aside />
      <ContatosList contatos={contatos} />
    </main>
  );
}
