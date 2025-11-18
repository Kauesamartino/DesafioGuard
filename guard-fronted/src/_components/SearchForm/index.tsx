interface SearchFormProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

export const SearchForm = ({ searchTerm, setSearchTerm }: SearchFormProps) => {
  return (
    <form className="w-full flex gap-2 border border-[#303030] rounded-lg" onSubmit={e => e.preventDefault()}>
      <input
        name="q"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        placeholder="Pesquisar contato..."
        className="flex-grow bg-transparent border-none outline-none text-white placeholder:text-neutral-500 w-[321px] px-4 py-3 text-sm font-normal text-[#777777]"
      />
    </form>
  );
};
