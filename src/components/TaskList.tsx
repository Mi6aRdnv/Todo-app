import { useState } from "react";

import type { TaskData } from "../types/task";
import type { FilterMode } from "../types/filter";

import Task from "./Task";

import { saveTasks } from "../utils/storage";

export default function TaskList({
	tasks,
	setTasks,
	filterMode,
}: {
	tasks: TaskData[];
	setTasks: React.Dispatch<React.SetStateAction<TaskData[]>>;
	filterMode: FilterMode;
}) {
	const taskQuantity = tasks.reduce<number>(
		(acc, task) => (task.status === "active" ? acc + 1 : acc),
		0,
	);

	const [draggedIndex, setDraggedIndex] = useState<null | number>(null);

	let filteredTasks;
	if (filterMode !== "all") {
		filteredTasks =
			filterMode === "active"
				? tasks.filter((task) => task.status === "active")
				: tasks.filter((task) => task.status === "completed");
	} else {
		filteredTasks = tasks;
	}
	const taskList = filteredTasks.map((task) => {
		return (
			<Task
				text={task.text}
				status={task.status}
				key={tasks.indexOf(task)}
				taskIndex={tasks.indexOf(task)}
				setTasks={setTasks}
				draggedIndex={draggedIndex}
				setDraggedIndex={setDraggedIndex}
			/>
		);
	});

	function clearCompletedTask() {
		const newTasks = tasks.filter((task) => task.status !== "completed");

		saveTasks(newTasks);
		setTasks(newTasks);
	}

	return (
		<>
			<ul className="task-list">
				{taskList}

				<li className="box task-list-footer">
					<p className="task-count">{taskQuantity} items left</p>
					<button
						onClick={clearCompletedTask}
						type="button"
						className="clear-completed-button"
					>
						Clear Completed
					</button>
				</li>
			</ul>
		</>
	);
}
