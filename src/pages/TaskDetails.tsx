import { useParams, Link } from "react-router-dom";
import type { Task } from "../types/Task";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

type Props = {
  tasks: Task[];
};

export default function TaskDetails({ tasks }: Props) {
  const { id } = useParams();

  const mode = useSelector((state: RootState) => state.theme.mode);

  const pageBg =
    mode === "dark" ? "bg-[#1f1f23] text-white" : "bg-white text-black";

  const cardStyle =
    mode === "dark"
      ? "bg-[#2a2a2e] border-gray-600"
      : "bg-gray-50 border-gray-300";

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return (
      <main className={`min-h-screen p-6 ${pageBg}`}>
        <div className={`max-w-2xl mx-auto p-6 rounded-xl border ${cardStyle}`}>
          <p className="mb-4">Tarefa não encontrada.</p>

          <Link to="/" className="text-blue-500 underline">
            Voltar
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={`min-h-screen p-6 ${pageBg}`}>
      <div className={`max-w-2xl mx-auto p-6 rounded-xl border ${cardStyle}`}>
        <h1 className="text-3xl font-bold mb-4">Tarefa: {task.title}</h1>

        <p className="mb-4 whitespace-pre-line">{task.description}</p>

        <p>Status: {task.status ? "Completo" : "Pendente"}</p>

        <Link to="/" className="text-blue-500 underline mt-4 block">
          Voltar
        </Link>
      </div>
    </main>
  );
}