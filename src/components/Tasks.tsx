import { Check, PenBoxIcon, Trash2, X } from "lucide-react";
import type { Task } from "../types/Task";
import { useEffect, useRef } from "react";

type Props = {
  task: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function Tasks(props: Props) {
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
  return (
    <section className="w-full overflow-auto">
      <table className="w-full">
        <thead className="border border-gray-300">
          <tr>
            <th className="p-3">Tarefa</th>
            <th className="p-3">Status</th>
            <th className="p-3">Ações</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {props.task.map(
            (task) => (
              <tr key={task.id.toString()} className="border border-gray-200 hover:bg-[#353539] active:bg-[#2a2a2e]">
                <td className="p-3">
                  <button className="text-blue-500 select-none">{task.title}</button>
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
                  <button
                    className="cursor-pointer bg-[#00EBC7] hover:bg-[#02bea2] active:bg-[#029e7f] rounded-3xl p-3 w-fit"
                    title="Editar tarefa">
                    <span className="sr-only">Editar tarefa</span>
                    <PenBoxIcon
                      className="text-black"
                      strokeWidth={2.4}/>
                  </button>
                  <button
                    className="cursor-pointer bg-red-600 hover:bg-[#cc0000] active:bg-[#990000] rounded-3xl p-3 w-fit"
                    title="Deletar tarefa">
                    <span className="sr-only">Deletar tarefa</span>
                    <Trash2
                      className="text-black"
                      strokeWidth={2.4}/>
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </section>
  );
}
