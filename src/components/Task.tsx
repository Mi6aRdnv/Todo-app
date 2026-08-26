import { useTodoStore } from "../store/useTodoStore";

import type { Status, TaskData } from "../types/task";

import crossIcon from "../assets/images/icon-cross.svg";
import checkIcon from "../assets/images/icon-check.svg";

export default function Task({
	text,
	status,
	taskIndex,
	draggedIndex,
	setDraggedIndex,
}: {
	text: string;
	status: Status;
	taskIndex: number;
	draggedIndex: null | number;
	setDraggedIndex: React.Dispatch<React.SetStateAction<null | number>>;
}) {
	const tasks = useTodoStore((state) => state.tasks);
	const updateTasks = useTodoStore((state) => state.updateTasks);

	function toggleTaskStatus() {
		const newStatus: Status = status === "active" ? "completed" : "active";
		const newTasks = tasks.map((task: TaskData, index: number) =>
			index === taskIndex ? { ...task, status: newStatus } : task,
		);

		updateTasks(newTasks);
	}
	function deleteTask() {
		const newTasks = tasks.filter(
			(_task: TaskData, index: number) => index !== taskIndex,
		);

		updateTasks(newTasks);
	}
	function handleDrop(targetIndex: number) {
		if (draggedIndex === null) return;

		const newTasks = [...tasks];
		const [draggedTask] = newTasks.splice(draggedIndex, 1);
		newTasks.splice(targetIndex, 0, draggedTask);

		updateTasks(newTasks);
	}

	return (
		<li
			draggable
			onDragStart={() => setDraggedIndex(taskIndex)}
			onDrop={() => handleDrop(taskIndex)}
			onDragOver={(event) => event.preventDefault()}
			className="box"
		>
			<button
				type="button"
				className={
					status === "completed" ? "checkbox--completed checkbox" : "checkbox"
				}
				onClick={toggleTaskStatus}
			>
				{status === "completed" && <img src={checkIcon} alt="Check" />}
			</button>
			<p
				className={
					status === "completed"
						? "task-text--completed create-task-input"
						: "create-task-input"
				}
			>
				{text}
			</p>
			<button onClick={deleteTask} type="button" className="delete-task-button">
				<img src={crossIcon} alt="Delete task" />
			</button>
		</li>
	);
}
