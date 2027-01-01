# Continuous integration and Cloudflare deployment

[GitHub Actions](../../.github/workflows/ci.yml) checks pull requests targeting `main` and pushes to `main`. The **Build and test** job runs on Ubuntu with read-only repository access. A newer commit cancels the previous run for that pull request or branch. Builds, tests and deployment validation require no credentials. Only the main-branch publish step receives Cloudflare credentials.

## Reproduce the job locally

Follow [local setup](local.md) for Node 26.15.1 and npm 12.2.3. Run these commands from the repository root in a fresh terminal. The clean install replaces the local dependency directory.

```sh
export CI=true NX_DAEMON=false NX_NO_CLOUD=true
npm ci --no-audit
npx nx run-many -t build --parallel=2
npm test -- --ci
npx wrangler deploy --dry-run
```

Expect all six Nx builds and all Jest suites to pass. GitHub caches npm downloads and installs from the lockfile on every run. The workflow pins the GitHub actions to commits. Update those pins and the runtime versions when upgrading the toolchain.

## Test discovery

Nx 24 no longer provides the Jest executor referenced by the older project targets. Use `npm test` to run the [workspace Jest configuration](../../jest.config.ts) directly. The web project runs Angular and library tests in jsdom. The API project runs in Node. The script enables Node VM modules for ES module dependencies. Node may print an experimental warning.

Place new specs under an existing project root. When adding an application outside those roots, update the Jest configuration. Check discovery with `npm test -- --listTests`.

## Verify on GitHub

Open the pull request's **Checks** tab and inspect **Build and test**. If a step fails, reproduce it locally and push the correction. Confirm the run for the newest commit passes. Requiring the check before merge is a separate repository ruleset setting.

Lint is outside this job while the [known library errors](local.md) remain open.

## Cloudflare deployment

[Wrangler](../../wrangler.jsonc) packages only the Angular output in `dist/apps/rosecreek-web/browser` for the `rosecreek-goldens` Worker. The NestJS server stays local. Pull requests run a dry run after tests. Successful pushes to `main` publish the same build when configured, including direct pushes. Use branch protection to enforce review.

To preview after the build, run `npx wrangler dev --local --port 8787` from the repository root. Visit [the homepage](http://localhost:8787/) and [a deep link](http://localhost:8787/dogs). Both should display Coming Soon with the swimming retriever. Stop the preview with Ctrl+C.

### Enable publishing

1. Confirm the intended Cloudflare account has a workers.dev subdomain and no unrelated Worker named `rosecreek-goldens`. The temporary address is public. The [registered domain](../infrastructure/domain.md) stays separate.
2. Follow [Cloudflare's GitHub Actions setup](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/). Scope a Workers Scripts edit token to the target account. No DNS changes are needed for this stage.
3. Under the repository's **Settings → Secrets and variables → Actions**, add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as repository secrets. Keep tokens out of files, logs and chat.
4. Merge the deployment PR after configuring the secrets, or rerun the latest trusted post-merge workflow on main if already merged. With both secrets absent, the job reports a skipped deployment in its summary. With one missing, the publish step fails.
5. Check **Publish verified site to Cloudflare** for the deployed URL and version. Verify the live portrait and direct links before connecting DNS. A passing pull request check alone does not establish that the site is live.
