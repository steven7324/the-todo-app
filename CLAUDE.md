# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun run dev      # Start dev server (uses Bun runtime via --bun flag)
bun run build    # Production build
bun run lint     # ESLint via Next.js
bun test         # Run all tests
bun test tests/store/todoStore.test.ts  # Run a single test file
```

## Architecture

**Runtime:** Next.js 15 (App Router) + React 19 RC, run with Bun (`bun --bun run next dev`). Tests use `bun:test`.

**State management:** Zustand store created via `createTodoStore()` factory (not a singleton). The factory pattern enables isolated store instances per test without module-level state bleed. The store is provided via React Context in `app/lib/store/StoreProvider.tsx`; components consume it through the `useTodoStore(selector)` hook exported from that file.

**Logic layer:** All business logic lives in pure functions in `app/lib/logic/` — `todoLogic.ts` (add, delete, toggle, edit) and `filterLogic.ts` (filter, counts, clearCompleted). The store delegates to these; components never call logic functions directly. This is the testability boundary — unit tests target the store via `createTodoStore()`, not the logic functions individually.

**Path alias:** `@/*` maps to the repo root, so imports look like `@/app/lib/store/todoStore`.

**No persistence:** State is in-memory only; there is no localStorage, database, or API layer.
