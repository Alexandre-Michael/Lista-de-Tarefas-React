import { useSelector } from "react-redux";
import type { RootState } from "../store";

type Props = {
  searchInput: string;
  setSearchInput: React.Dispatch<React.SetStateAction<string>>;
  onSearch: () => void;
};

export default function SearchTasks({
  searchInput,
  setSearchInput,
  onSearch,
}: Props) {
  const mode = useSelector((state: RootState) => state.theme.mode);

  const inputStyle =
    mode === "dark"
      ? "bg-[#323232] text-white border-gray-600 placeholder:text-gray-400"
      : "bg-white text-black border-gray-300 placeholder:text-gray-500";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch();
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <input
        type="search"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Pesquisar tarefa..."
        className={`border px-5 py-3 rounded-xl w-full outline-none ${inputStyle}`}
      />
    </form>
  );
}