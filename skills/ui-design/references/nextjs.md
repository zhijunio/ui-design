# Next.js support

Read this when the user requests Next.js or the target prototype already uses it.

## Continue the project's router

- Inspect package.json, the lockfile, and the source tree first. Preserve the installed Next.js version, package manager, router, styling setup, and scripts.
- For App Router projects, keep route pages and shared layouts in the existing app directory. Put persistent navigation and shell in the appropriate shared layout or component.
- For Pages Router projects, continue using pages and the existing app-level layout pattern. Do not migrate routers as part of a prototype task.
- Use Next.js navigation primitives such as Link and the router APIs already used by the project. Do not add React Router to a Next.js app.

## Keep interactivity in the right boundary

- In App Router, keep pages and layouts as Server Components by default. Add the use client directive only to the smallest component that needs local state, event handlers, effects, or browser APIs.
- Keep prototype data local unless a real service is part of the request. Do not add route handlers, database access, authentication, or Server Actions merely to make a demonstration appear production-backed.
- Keep shared state and navigation behavior in the existing application structure. A route change should preserve shell state that users expect to persist.

## Run and verify the actual project

- Use the existing package scripts and lockfile. If no Next.js project exists and the user requested one, scaffold a minimal Next.js app with the available project tooling; do not silently switch to Vite.
- Use the project's existing CSS, Tailwind, component library, fonts, and asset conventions. Do not introduce an unrelated UI system.
- Start the documented dev command and inspect the rendered routes in the browser. Check a direct route load, client-side navigation, and the interactive states relevant to the main flow.
- Do not add a fake API just to make the prototype feel complete. Clearly identify mocked values, local-only actions, and unimplemented integrations in the handoff.
