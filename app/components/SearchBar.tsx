// ABOUTME: Search input component that filters todos by text in real-time.
// ABOUTME: Reads and writes searchQuery from the todo store.

"use client";

import { useTodoStore } from "@/app/lib/store/StoreProvider";

export function SearchBar() {
  const searchQuery = useTodoStore((state) => state.searchQuery);
  const setSearchQuery = useTodoStore((state) => state.setSearchQuery);

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search todos..."
        className="flex-1 px-4 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-black"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery("")}
          className="px-4 py-2 border border-border rounded hover:bg-black hover:text-white transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  );
}
