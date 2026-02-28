import { Routes, Route } from "react-router-dom";
import type { Task } from "./types/Task";

import Home from "./pages/Home";
import TaskDetails from "./pages/TaskDetails";
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", [
    {
      id: 1,
      title: "Hicaro testar o site (clique no nome da tarefa)",
      description: `Atividade Aula 02 – Neste site foram utilizados os conceitos de estado (state) e props. 
      Atividade Aula 04 – No menu inicial há um botão de troca de tema desenvolvido com a biblioteca Redux Toolkit 
      Atividade Aula 05 – A barra de pesquisa está funcional, utilizando o conceito de rotas dinâmicas, e as tarefas são filtradas de acordo com os parâmetros da URL 
      Atividade Aula 06 – A criação de tarefas foi feita por meio de um formulário, utilizando a biblioteca React Hook Form 
      Atividade Aula 07 – Foi implementado um Hook Customizado para salvar as tarefas no localStorage.`,
      status: false,
    },
  ]);

  return (
    <Routes>
      <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} />} />
      <Route path="/tasks/:id" element={<TaskDetails tasks={tasks} />} />
    </Routes>
  );
}