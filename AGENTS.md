# Repository Guidelines

## Project Structure & Module Organization

- `src/main.ts` initializes the Even Hub bridge, creates the G2 text container, and handles tap events. `index.html` loads this entry point.
- `src/assets/` holds source assets. Vite serves `public/` as static files and writes production output to `dist/`.
- `app.json` defines Even Hub metadata and permissions. `vite.config.ts` and `tsconfig.json` configure the build. See [README.md](README.md) for setup and simulator debugging.

## Build & Development Commands

- `npm ci` installs the dependencies pinned in `package-lock.json`.
- `npm run dev` starts Vite. In another terminal, run `evenhub-simulator http://localhost:5173` with the URL printed by Vite.
- `npm run build` runs the TypeScript check and builds into `dist/`. `npm run preview` serves that build locally.

## Coding Style & Naming

Match the surrounding TypeScript style. Use two-space indentation, single quotes, and omit trailing semicolons. Use camelCase for local names and keep SDK property names as defined, such as `containerID`. The TypeScript configuration checks unused locals and parameters. The project has no separate lint or formatting command.

## Testing Guidelines

The repository has no automated test suite or coverage target. Run `npm run build` and verify behavior changes in the simulator. For input changes, confirm that a single tap increments the counter once and that a double tap opens the system exit confirmation. Handle an omitted `eventType` as a click only when the `sysEvent` object is present.

## Commits & Pull Requests

The Git history has one initial commit and no established message convention. Use a short, descriptive subject. In pull requests, summarize the behavior change and list what you verified. Link related issues when available and include a simulator screenshot for visible changes.
