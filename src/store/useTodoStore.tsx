import { create } from "zustand";

import { loadTasks, saveTasks } from "../utils/storage";

import type { TaskData } from "../types/task";

type TodoStore = {
	tasks: TaskData[];
	clearCompletedTask: () => void;
	updateTasks: (newTasks: TaskData[]) => void;
};

export const useTodoStore = create<TodoStore>((set) => ({
	tasks: loadTasks(),
	clearCompletedTask: () =>
		set((state) => {
			const newTasks = state.tasks.filter(
				(task) => task.status !== "completed",
			);
			saveTasks(newTasks);
			return { tasks: newTasks };
		}),
	updateTasks: (newTasks) =>
		set(() => {
			saveTasks(newTasks);
			return { tasks: newTasks };
		}),
}));
