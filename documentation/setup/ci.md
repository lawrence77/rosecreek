# Continuous integration

[GitHub Actions](../../.github/workflows/ci.yml) checks pull requests targeting `main` and pushes to `main`. The **Build and test** job runs on Ubuntu with read-only repository access. A newer commit cancels the previous run for that pull request or branch. No Cloudflare, Google or Nx Cloud credentials are needed.

## Reproduce the job locally

Follow [local setup](local.md) for Node 26.15.1 and npm 12.2.3. Run these commands from the repository root in a fresh terminal. The clean install replaces the local dependency directory.

```sh
export CI=true NX_DAEMON=false NX_NO_CLOUD=true
npm ci --no-audit
npx nx run-many -t build --parallel=2
npm test -- --ci
```

Expect all six Nx builds and all Jest suites to pass. GitHub caches npm downloads and installs from the lockfile on every run. The workflow pins the GitHub actions to commits. Update those pins and the runtime versions when upgrading the toolchain.

## Test discovery

Nx 24 no longer provides the Jest executor referenced by the older project targets. Use `npm test` to run the [workspace Jest configuration](../../jest.config.ts) directly. The web project runs Angular and library tests in jsdom. The API project runs in Node. The script enables Node VM modules for ES module dependencies. Node may print an experimental warning.

Place new specs under an existing project root. When adding an application outside those roots, update the Jest configuration. Check discovery with `npm test -- --listTests`.

## Verify on GitHub

Open the pull request's **Checks** tab and inspect **Build and test**. If a step fails, reproduce it locally and push the correction. Confirm the run for the newest commit passes. Requiring the check before merge is a separate repository ruleset setting.

Deployment is planned separately. Lint is outside this job while the [known library errors](local.md) remain open.
