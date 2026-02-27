export default function AddTask() {
  return (
    <div className="flex justify-center max-[360px]:w-full">
      <button className="bg-cyan-950 text-cyan-400 border border-cyan-400 border-b-4 font-medium overflow-hidden relative w-full px-2 sm:px-6 py-2 sm:py-3 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group whitespace-nowrap text-sm sm:text-base">
        <span className="bg-cyan-400 shadow-cyan-400 absolute -top-[150%] left-0 inline-flex w-80 h-1.25 rounded-md opacity-50 group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]"></span>
        <span>Adicionar Tarefa</span>
      </button>
    </div>
  );
}
