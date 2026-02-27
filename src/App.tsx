import AddTask from "./components/AddTask";
/*import Header from "./components/Header/Header";*/
import SearchTasks from "./components/SearchTasks";
import Tasks from "./components/Tasks";
import Title from "./components/Title";
import type { Task } from "./types/Task"
import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Estudar React",
      description: "Ler a documentação oficial e fazer exercícios práticos.",
      status: false,
    },
    {
      id: 2,
      title: "Fazer compras",
      description: "Comprar mantimentos para a semana.",
      status: true,
    },
    {
      id: 3,
      title: "Exercitar-se",
      description: "Fazer uma caminhada de 30 minutos no parque.",
      status: false,
    },
  ]);
  
  return (
    <>
      {/*<Header/>*/}
      <main className="flex w-full min-h-screen">
        <section className="flex flex-col items-center w-full max-w-3xl mx-auto px-4">
          <Title>Lista de Tarefas</Title>
          <div className="flex max-[360px]:flex-col sm:flex-row gap-4 text-center w-full items-center mb-8">
            <AddTask />
            <SearchTasks />
          </div>
          <Tasks task={tasks} setTasks={setTasks} />
        </section>
      </main>
    </>
  );
}
