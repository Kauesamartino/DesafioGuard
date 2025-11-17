import { Button } from '@/_components/shared/Button'

export const SearchForm = () => {
    return (
        <form className="w-full flex gap-2 border border-[#303030] rounded-lg">
            <input
                name='q'
                placeholder="Pesquisar contato..."
                className="flex-grow bg-transparent border-none outline-none text-white placeholder:text-neutral-500 w-[321px] px-4 py-3 text-sm font-normal text-[#777777]"
            />
        </form>
    )
}