import type { TaskData } from "../types/task";

export function saveTasks(tasks: TaskData[]) {
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function loadTasks(): TaskData[] {
	const tasks = localStorage.getItem("tasks");

	return tasks ? JSON.parse(tasks) : [];
}
