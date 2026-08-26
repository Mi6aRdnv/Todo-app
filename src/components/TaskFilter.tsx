import { useFilterModeStore } from "../store/useFilterModeStore";

export default function TaskFilter() {
	const filterMode = useFilterModeStore((state) => state.filterMode);
	const setFilterMode = useFilterModeStore((state) => state.setFilterMode);

	return (
		<div className="task-filter box">
			<button
				onClick={() => setFilterMode("all")}
				type="button"
				className={filterMode === "all" ? "filter filter--chosen" : "filter"}
			>
				All
			</button>
			<button
				onClick={() => setFilterMode("active")}
				type="button"
				className={filterMode === "active" ? "filter filter--chosen" : "filter"}
			>
				Active
			</button>
			<button
				onClick={() => setFilterMode("completed")}
				type="button"
				className={
					filterMode === "completed" ? "filter filter--chosen" : "filter"
				}
			>
				Completed
			</button>
		</div>
	);
}
