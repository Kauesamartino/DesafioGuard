import { Aside } from "@/_components/Aside";
import { ContatosList } from "@/_components/ContatosList";

export default function Home() {
  return (
    <main className="h-[100vh] flex gap-16">
      <Aside />
      <ContatosList />
    </main>
  );
}
