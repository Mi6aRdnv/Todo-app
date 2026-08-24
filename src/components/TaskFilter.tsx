import type { FilterMode } from "../types/filter";

export default function TaskFilter({
	filterMode,
	setFilterMode,
}: {
	filterMode: FilterMode;
	setFilterMode: React.Dispatch<React.SetStateAction<FilterMode>>;
}) {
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
