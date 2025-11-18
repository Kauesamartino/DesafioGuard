interface NameFilterProps {
  selectedLetter: string | null;
  setSelectedLetter: (letter: string | null) => void;
}

export const NameFilter = ({ selectedLetter, setSelectedLetter }: NameFilterProps) => {
  const alfabeto = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

  return (
    <div className="flex flex-col max-h-full overflow-y-auto no-scrollbar bg-[#C4F120] w-[75px] py-4 rounded-2xl text-center text-[#5E5E5E] gap-3.5">
      {alfabeto.map(letra => (
        <span
          key={letra}
          onClick={() => setSelectedLetter(letra === selectedLetter ? null : letra)}
          className={`cursor-pointer text-md font-bold transition-all duration-200 ${
            selectedLetter === letra ? "text-3xl text-[#111111]" : "text-[#5E5E5E] hover:text-3xl hover:text-[#111111]"
          }`}
        >
          {letra}
        </span>
      ))}
    </div>
  );
};
