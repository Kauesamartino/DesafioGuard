export const NameFilter = () => {

    const alfabeto = Array.from({length: 26}, (_, i) =>
        String.fromCharCode(65 + i)
    );

    return (
        <div className="flex flex-col max-h-full overflow-y-auto no-scrollbar bg-[#C4F120] w-[75px] py-4 rounded-2xl text-center text-[#5E5E5E] gap-3.5">
            {alfabeto.map((letra) => (
                <span key={letra} className="cursor-pointer text-[#5E5E5E] text-md font-bold hover:text-3xl hover:text-[#111111] transition-all duration-200">
                    {letra}
                </span>
            ))}
        </div>
    )
} 