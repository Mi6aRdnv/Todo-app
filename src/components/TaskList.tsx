import { useState } from "react";
import { useTodoStore } from "../store/useTodoStore";
import { useFilterModeStore } from "../store/useFilterModeStore";

import Task from "./Task";

export default function TaskList() {
	const tasks = useTodoStore((state) => state.tasks);
	const filterMode = useFilterModeStore((state) => state.filterMode);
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
				draggedIndex={draggedIndex}
				setDraggedIndex={setDraggedIndex}
			/>
		);
	});

	return (
		<>
			<ul className="task-list">
				{taskList}

				<li className="box task-list-footer">
					<p className="task-count">{taskQuantity} items left</p>
					<button
						onClick={useTodoStore((state) => state.clearCompletedTask)}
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
