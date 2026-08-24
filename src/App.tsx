import { useState } from "react";

import type { TaskData } from "./types/task";
import type { FilterMode } from "./types/filter";

import "./App.css";
import Header from "./components/Header";
import CreateTask from "./components/CreateTask";
import TaskList from "./components/TaskList";
import TaskFilter from "./components/TaskFilter";

import { loadTasks } from "./utils/storage";

function App() {
	const [tasks, setTasks] = useState<TaskData[]>(loadTasks());
	const [filterMode, setFilterMode] = useState<FilterMode>("all");

	return (
		<div className="container">
			<Header />
			<CreateTask tasks={tasks} setTasks={setTasks} />
			<TaskList tasks={tasks} setTasks={setTasks} filterMode={filterMode} />
			<TaskFilter filterMode={filterMode} setFilterMode={setFilterMode} />
			<p className="drag-instructions">Drag and drop to reorder list</p>
		</div>
	);
}

export default App;
