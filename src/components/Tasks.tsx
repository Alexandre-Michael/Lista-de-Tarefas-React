import { Check, PenBoxIcon, Trash2, X } from "lucide-react";
import type { Task } from "../types/Task";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { Link } from "react-router-dom";

type Props = {
  task: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function Tasks(props: Props) {
  const mode = useSelector((state: RootState) => state.theme.mode);
  const tableBg =
    mode === "dark" ? "text-white" : "bg-white text-black";

  const borderColor =
    mode === "dark" ? "border-white" : "border-black";

  const hoverColor =
    mode === "dark" ? "hover:bg-gray-800" : "hover:bg-gray-100";

  const modalBg =
  mode === "dark" ? "bg-[#1f1f23] text-white border-gray-600" : "bg-white text-black border-gray-300";

  const inputStyle =
    mode === "dark"
      ? "bg-[#323232] text-white border-gray-600 placeholder:text-gray-400"
      : "bg-white text-black border-gray-300 placeholder:text-gray-500";

  const buttonNeutral =
    mode === "dark" ? "border-gray-600 hover:bg-gray-800" : "border-gray-300 hover:bg-gray-100";

  //console.log(props);

  const oldTasks = useRef(props.task);
    useEffect(() => {
    props.task.forEach((currentTask) => {
      const oldTask = oldTasks.current.find(t => t.id === currentTask.id)
      if (oldTask && oldTask.status !== currentTask.status){
        console.log(`A tarefa ${currentTask.title} mudou para o status: 
          ${currentTask.status ? "Completo" : "Pendente"}`)
      }
    })
    oldTasks.current = props.task
  },[props.task])

const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  function openEditModal(task: Task) {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description ?? "");  }

  function closeEditModal() {
    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");
  }

  function saveEdit() {
    if (!editingTask) return;

    const title = editTitle.trim();
    const description = editDescription.trim();

    if (!title) {
      alert("Título não pode ficar vazio.");
      return;
    }

    props.setTasks((prev) =>
      prev.map((t) =>
        t.id === editingTask.id
          ? { ...t, title, description }
          : t
      )
    );

    closeEditModal();
  }

  // ====== EXCLUIR (NOVO) ======
  function deleteTask(task: Task) {
    const ok = window.confirm(`Deseja excluir a tarefa "${task.title}"?`);
    if (!ok) return;

    props.setTasks((prev) => prev.filter((t) => t.id !== task.id));
  }

  return (
    <section className="w-full overflow-auto">
      <table className={`w-full ${tableBg}`}>
        <thead className={`border ${borderColor}`}>
          <tr>
            <th className="p-3">Tarefa</th>
            <th className="p-3">Status</th>
            <th className="p-3">Ações</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {props.task.map(
            (task) => (
              <tr key={task.id} className={`border ${borderColor} ${hoverColor} transition-colors`}>
                <td className="p-3">
                  <Link to={`/tasks/${task.id}`} 
                  className="text-blue-500 select-none">
                    {task.title}
                  </Link>
                </td>
                <td className="p-3 select-none">{task.status ? "Completo" : "Pendente"}</td>
                <td className="flex max-[425px]:flex-col p-3 justify-center gap-4 items-center">
                  <button onClick={() => { 
                    props.setTasks(prev => prev.map(t => t.id === task.id 
                    ? {...t, status: !t.status} 
                    : t ));}}
                    className="cursor-pointer bg-blue-600 hover:bg-blue-800 active:bg-blue-800 rounded-3xl p-3 w-fit">
                    {task.status ? (
                    <>
                    <span className="sr-only">Marcar como pendente</span>
                    <X className="text-black"
                      strokeWidth={2.4}/>
                    </>
                    ):(
                    <>
                    <span className="sr-only">Marcar como concluido</span>
                    <Check className="text-black"
                      strokeWidth={2.4}/>
                    </>
                    )}
                  </button>
                  
                {/* Editar */}
                <button
                  onClick={() => openEditModal(task)}
                  className="cursor-pointer bg-[#00EBC7] hover:bg-[#02bea2] active:bg-[#029e7f] rounded-3xl p-3 w-fit"
                  title="Editar tarefa"
                >
                  <span className="sr-only">Editar tarefa</span>
                  <PenBoxIcon className="text-black" strokeWidth={2.4} />
                </button>

                {/* Excluir */}
                <button
                  onClick={() => deleteTask(task)}
                  className="cursor-pointer bg-red-600 hover:bg-[#cc0000] active:bg-[#990000] rounded-3xl p-3 w-fit"
                  title="Deletar tarefa"
                >
                  <span className="sr-only">Deletar tarefa</span>
                  <Trash2 className="text-black" strokeWidth={2.4} />
                </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
      {/* MODAL DE EDIÇÃO (NOVO) */}
      {editingTask && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
          onClick={closeEditModal}
        >
          <div
            className={`w-full max-w-md rounded-xl p-6 border ${modalBg}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Editar Tarefa</h2>

              <button
                type="button"
                onClick={closeEditModal}
                className="px-3 py-1 rounded-md border border-gray-600 hover:bg-gray-800"
              >
                X
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <input
                className={`border px-4 py-2 rounded-xl w-full outline-none ${inputStyle}`}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Título"
              />

              <textarea
                className={`border px-4 py-2 rounded-xl w-full outline-none min-h-[90px] ${inputStyle}`}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Descrição"
              />

              <div className="flex gap-3 justify-end mt-2">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className={`px-4 py-2 rounded-md border ${buttonNeutral}`}
                >
                  Cancelar
                </button>

                <button
                  type="button"
                  onClick={saveEdit}
                  className="px-4 py-2 rounded-md bg-cyan-700 hover:bg-cyan-800"
                >
                  Salvar
                </button>
              </div>
            </div>
          </div>
        </div>
         )}
    </section>
  );
}
