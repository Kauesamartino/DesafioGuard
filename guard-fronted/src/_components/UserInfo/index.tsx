import { findUserById } from "@/actions/userAction";


export const UserInfo = async () => {
  const { user, error } = await findUserById();

  if (error) return <p>Erro ao carregar usuário</p>;

  return (
    <div className="text-left text-[12px] w-[100%]">
      <p className="text-[#5E5E5E] font-bold">Logado como:</p>
      <p className="text-[#E2E2E2] font-normal">{user.user.email}</p>
    </div>
  );
};
