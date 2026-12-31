# ADR 0001 — Keep Angular and NestJS in one Nx workspace

**Status** — Proposed for review. This record explains why we should retain the stack already running in Rose Creek.

## Context

Rose Creek has a browser application, a Node.js API, and four buildable Angular libraries. A feature such as an inquiry form can require changes to the page, the request format, and server validation. We want to review those changes together while keeping each application independently runnable.

## Decision

Keep Angular for the browser, NestJS for the API, and Nx for coordinating development and builds. Use the workspace's TypeScript compiler and local CLIs so contributors run the same tool versions.

- **Angular** gives each feature a component and a route. The [router](../../apps/rosecreek-web/src/app/app.routes.ts) already loads views such as dogs and litters on demand. We can change one view in its library without moving routing or page logic into the API.
- **NestJS** separates HTTP handling in controllers from business rules in services. Its dependency injection lets tests replace a service without starting external infrastructure. The [API bootstrap](../../apps/rosecreek-api/src/main.ts) applies validation centrally. As we add endpoints, we can keep validation on the server even when Angular checks the same form for immediate feedback.
- **Nx** gives both apps and the libraries consistent task names and tracks dependencies between projects. A developer can serve one app while working on a view, then build all six projects before review. Nx can reuse cached build results when inputs are unchanged.

Both frameworks use TypeScript and dependency injection. That reduces the number of programming conventions a contributor needs to learn. If both sides need the same request type, keep it in a browser-safe library. TypeScript types disappear at runtime, so the API still needs to validate incoming data.

## How local serving works

Run each command from the repository root in a separate terminal. Nx reads the project's serve target and starts the corresponding development process.

| Project | Command | What runs |
| --- | --- | --- |
| [Frontend](../../apps/rosecreek-web/project.json) | `npx nx serve rosecreek-web` | Angular's development server uses the development build and serves the browser app at `http://localhost:4200`. |
| [Backend](../../apps/rosecreek-api/project.json) | `npx nx serve rosecreek-api` | The Nx Node executor runs the [webpack build](../../apps/rosecreek-api/webpack.config.js) output. NestJS listens on port 3000 by default and prefixes routes with `/v0`. |

The browser calls the API over HTTP. The API allows the frontend's local origin through CORS. The two processes can start independently, so a working page alone does not verify the API. Check `GET /v0` for the greeting. Feature endpoints such as dogs and litters remain disabled.

See [local setup](../setup/local.md) for versions, installation, and verification. These development servers do not define production hosting.

## Alternatives and consequences

- **Separate repositories or independent CLI scripts** would reduce reliance on Nx. Changes spanning a view and the API would require coordinating separate reviews or maintaining our own cross-project build scripts.
- **A lightweight Express API** would need less structure for today's greeting endpoint. We prefer NestJS as feature routes return because it provides a consistent place for validation, controllers, and service dependencies.
- **A smaller frontend library** could suit a static site. Replacing Angular would require rebuilding the existing routed views and choosing new conventions for forms and services.

The main cost is coordinated upgrades. During the build recovery, TypeScript 7 blocked lint tooling and exceeded Angular's supported compiler range. Keep the lockfile under version control and check Angular, Nx plugins, TypeScript, and lint tooling together during upgrades. Verify both servers and all six builds before accepting a toolchain change.
