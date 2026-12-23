# GitHub Copilot Instructions

## Project overview

- This is a Next.js 15 todo application using React 19 RC, Zustand 4, Tailwind CSS, and Bun.
- The app is the main UI under `app/`.
- The domain model and pure operations live in `app/lib/`.
- Zustand state and the React provider are in `app/lib/store/`.
- Bun tests live under `tests/` and mirror the logic/store structure.
- Use the `@/*` import alias for workspace imports.

## Repository conventions

- Preserve the existing App Router structure and `"use client"` boundary.
- Keep React components small and focused. Put reusable or stateful UI in `app/components/`.
- Keep Todo mutations immutable and in pure functions under `app/lib/logic/`; do not mutate Todo arrays or objects.
- Add store actions through the Zustand store interface and expose state only with narrow selectors.
- Preserve the `Todo` shape: `id`, `text`, `completed`, and `createdAt`.
- Use strict TypeScript types. Avoid `any`, unsafe casts, and silent fallbacks.
- Match the existing formatting and two-space indentation.
- Reuse Tailwind and the existing CSS theme variables instead of introducing ad hoc styling.
- For new interactive controls, preserve keyboard, label, focus, and disabled-state behavior.
- Do not add persistence or external services unless the request explicitly requires it.

## Data flow

- `app/page.tsx` composes `AddTodoForm` and `TodoList`.
- `TodoStoreProvider` owns the client-side Zustand store.
- Components obtain state and actions through `useTodoStore`.
- Store methods delegate Todo transformations to `todoLogic`.
- New logic should generally follow this flow:
  1. Add or update the pure function in `app/lib/logic/todoLogic.ts`.
  2. Expose it as a store action when components need it.
  3. Update components to consume the store action or state.
  4. Add focused Bun tests for the logic and store behavior.

## Implementation checklist

- Read the relevant component, store, logic, type, and test files before changing code.
- Make the smallest complete change that addresses the request.
- Trim user-entered Todo text and reject empty or whitespace-only values.
- Preserve immutability and state isolation between store instances.
- Generate stable keys for rendered list items; use Todo IDs rather than array indexes.
- Add or update tests for behavior that is introduced or changed.
- Use `crypto.randomUUID()` or an existing project-approved ID helper for identifiers if the implementation requires changing ID generation.
- Do not alter unrelated UI or add dependencies unless necessary.

## Validation

Run the smallest relevant checks first, then broaden only when needed:

```powershell
bun test
bun run build
bun run lint
```

- Run targeted tests with `bun test tests/logic/todoLogic.test.ts` or `bun test tests/store/todoStore.test.ts`.
- A behavior change should include a test that fails without the change.
- Do not report success unless the relevant tests and build have passed.
- If a command fails, report the exact error and the affected file or subsystem.

## Code review instructions

Review only the actual diff and its relevant context. Do not report pre-existing issues as introduced findings.

### Review process

1. Identify the change's intended behavior and affected data flow.
2. Inspect the changed files plus direct callers and tests.
3. Confirm edge cases, immutability, and type safety.
4. Run targeted tests and the build or lint check when the change affects executable code.
5. Report only actionable findings that a maintainer should fix.

### Finding priorities

- **P0 - Blocker:** security vulnerability, data loss, crash, or broken core Todo behavior.
- **P1 - High:** incorrect state, React hydration/render errors, missing null/guard handling, or regressions that affect normal use.
- **P2 - Medium:** missing edge-case coverage, accessibility regressions, or implementation that is unreliable without a clear immediate failure.
- **P3 - Low:** narrowly useful maintainability or consistency improvements.

### Review focus

- State mutation or stale state.
- Empty, duplicate, missing-ID, and unknown-ID Todo cases.
- Store selector and provider misuse.
- React key stability and controlled-input behavior.
- Event handling and form submission.
- Accessibility: labels, semantic controls, keyboard operation, focus, and accessible text.
- Tailwind class correctness and class/theme consistency.
- TypeScript strictness and import correctness.
- Test isolation and assertions that verify behavior rather than implementation details.
- Security: user content rendering, unsafe HTML, secrets, dependencies, and external input handling.

### Review output

- Put findings first, ordered by severity.
- For each finding, include the absolute file path and 1-based line number, a concise explanation, and why it matters.
- Use this format: `[P1] Brief title — path:line`. Add a short description and the suggested fix.
- Include only concrete findings. If no material issue is found, explicitly say so.
- Do not mention unrelated style preferences, speculative risks, or pre-existing defects.
- Add test/build status after findings, or after the summary when there are no findings.
