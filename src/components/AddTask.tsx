import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

type FormData = {
  title: string;
  description: string;
};

type Props = {
  onAddTask: (title: string, description: string) => void;
};

export default function AddTask({ onAddTask }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const { register, handleSubmit, reset } = useForm<FormData>();

  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
    reset();
  }

  function onSubmit(data: FormData) {
    onAddTask(data.title, data.description);
    closeModal();
  }

  const mode = useSelector((state: RootState) => state.theme.mode);

  const modalBg = mode === "dark" ? "bg-[#1f1f23] text-white border-gray-600" : "bg-white text-black border-gray-300";
  const inputStyle =
    mode === "dark"
      ? "bg-[#323232] text-white border-gray-600 placeholder:text-gray-400"
      : "bg-white text-black border-gray-300 placeholder:text-gray-500";

  const buttonNeutral =
    mode === "dark" ? "border-gray-600 hover:bg-gray-800" : "border-gray-300 hover:bg-gray-100";

  return (
    <div className="flex justify-center max-[360px]:w-full">
      {/* BOTÃO QUE ABRE O POP-UP */}
      <button
        type="button"
        onClick={openModal}
        className="bg-cyan-950 text-cyan-400 border border-cyan-400 border-b-4 font-medium overflow-hidden relative w-full px-2 sm:px-6 py-2 sm:py-3 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group whitespace-nowrap text-sm sm:text-base"
      >
        <span className="bg-cyan-400 shadow-cyan-400 absolute -top-[150%] left-0 inline-flex w-80 h-1.25 rounded-md opacity-50 group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]"></span>
        <span>Adicionar Tarefa</span>
      </button>

      {/* POP-UP (MODAL) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
          onClick={closeModal}
        >
          <div
            className={`w-full max-w-md rounded-xl p-6 border ${modalBg}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Nova Tarefa</h2>

              <button
                type="button"
                onClick={closeModal}
                className="px-3 py-1 rounded-md border border-gray-600 hover:bg-gray-800"
              >
                X
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
              <input
                className={`border px-4 py-2 rounded-xl w-full outline-none ${inputStyle}`}
                placeholder="Título"
                {...register("title", { required: true })}
              />

              <textarea
                className={`border px-4 py-2 rounded-xl w-full outline-none min-h-[90px] ${inputStyle}`}
                placeholder="Descrição"
                {...register("description")}
              />

              <div className="flex gap-3 justify-end mt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className={`px-4 py-2 rounded-md border ${buttonNeutral}`}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-cyan-700 hover:bg-cyan-800"
                >
                  Criar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}