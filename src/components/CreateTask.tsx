import { useState, useRef } from "react";

import checkIcon from "../assets/images/icon-check.svg";
import { useTodoStore } from "../store/useTodoStore";

export default function CreateTask() {
	const tasks = useTodoStore((state) => state.tasks);
	const updateTasks = useTodoStore((state) => state.updateTasks);
	const [taskStatus, setTaskStatus] = useState<"active" | "completed">(
		"active",
	);
	const inputTextRef = useRef<HTMLInputElement>(null);

	function toggleTaskStatus() {
		setTaskStatus(taskStatus === "active" ? "completed" : "active");
	}

	function useAddTask(event: React.SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		if (inputTextRef.current === null || inputTextRef.current.value === "") {
			return;
		}

		const newTasks = [
			...tasks,
			{ text: inputTextRef.current.value, status: taskStatus },
		];
		inputTextRef.current.value = "";

		updateTasks(newTasks);
	}

	return (
		<form className="create-task-form box" onSubmit={useAddTask}>
			<button
				type="button"
				className={
					taskStatus === "completed"
						? "checkbox--completed checkbox"
						: "checkbox"
				}
				onClick={toggleTaskStatus}
			>
				{taskStatus === "completed" && <img src={checkIcon} alt="Check" />}
			</button>
			<input
				ref={inputTextRef}
				className={
					taskStatus === "completed"
						? "task-text--completed create-task-input"
						: "create-task-input"
				}
				type="text"
				placeholder="Create a new todo..."
				autoFocus
			/>
		</form>
	);
}
