import { create } from "zustand";

import type { FilterMode } from "../types/filter";

type FilterModeStore = {
	filterMode: FilterMode;
	setFilterMode: (newFilter: FilterMode) => void;
};

export const useFilterModeStore = create<FilterModeStore>((set) => ({
	filterMode: "all",
	setFilterMode: (newFilter) => set({ filterMode: newFilter }),
}));
