import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

import AddTask from "../components/AddTask";
import SearchTasks from "../components/SearchTasks";
import Tasks from "../components/Tasks";
import Title from "../components/Title";
import type { Task } from "../types/Task";
import ThemeToggle from "../components/ThemeToggle";

type Props = {
	tasks: Task[];
	setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function Home({ tasks, setTasks }: Props) {
	const [searchParams, setSearchParams] = useSearchParams();

	// 1) lê o valor atual da URL (?q=...)
	const q = searchParams.get("q") ?? "";

	// 2) estado do input (o que a pessoa está digitando)
	const [searchInput, setSearchInput] = useState(q);

	// 3) se alguém mudar a URL manualmente, atualiza o input
	useEffect(() => {
		setSearchInput(q);
	}, [q]);

	// 4) quando apertar Enter / clicar, escreve na URL
	function handleSearch() {
		const value = searchInput.trim();

		if (value) {
			setSearchParams({ q: value });
		} else {
			setSearchParams({}); // limpa a URL
		}
	}

	function handleAddTask(title: string, description: string) {
		setTasks((prev) => {
			const nextId = prev.length
				? Math.max(...prev.map((t) => t.id)) + 1
				: 1;
			return [
				...prev,
				{
					id: nextId,
					title,
					description,
					status: false,
				},
			];
		});
	}

	// 5) filtra usando o q da URL (não o input)
	const filteredTasks = useMemo(() => {
		return tasks.filter((task) =>
			task.title.toLowerCase().includes(q.toLowerCase()),
		);
	}, [tasks, q]);
	const mode = useSelector((state: RootState) => state.theme.mode);

	return (
		<main
			className={
				"flex w-full min-h-screen " +
				(mode === "dark"
					? "bg-[#1f1f23] text-white"
					: "bg-white text-black")
			}
		>
			<section className="flex flex-col items-center w-full max-w-3xl mx-auto px-4">
				<div className="w-full flex items-center justify-between mt-8 mb-8">
					<Title>Lista de Tarefas</Title>
					<ThemeToggle />
				</div>

				<div className="flex max-[360px]:flex-col sm:flex-row gap-4 text-center w-full items-center mb-8">
					<AddTask onAddTask={handleAddTask} />
					<SearchTasks
						searchInput={searchInput}
						setSearchInput={setSearchInput}
						onSearch={handleSearch}
					/>
				</div>
				<Tasks task={filteredTasks} setTasks={setTasks} />
			</section>
		</main>
	);
}
