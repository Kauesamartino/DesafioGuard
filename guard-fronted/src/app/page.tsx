import { redirect } from "next/navigation";
import { cookies } from "next/headers";

import { Aside } from "@/_components/Aside";
import { ContatosList } from "@/_components/ContatosList";

export default async function Home() {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    redirect("/Login");
  }

  return (
    <main className="h-[100vh] flex gap-16">
      <Aside />
      <ContatosList />
    </main>
  );
}
