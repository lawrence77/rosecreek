# Set up Rose Creek locally

Use this guide for a new computer or a checkout that predates the Angular and Nx upgrade. The commands assume macOS or Linux with Bash or Zsh. On Windows, use a Linux shell in WSL. The reference build ran on macOS.

## 1. Prepare the machine

Install [Git](https://git-scm.com/downloads) and [nvm](https://github.com/nvm-sh/nvm#installing-and-updating), then reopen your terminal. Confirm that you have read access to [Rose Creek](https://github.com/lawrence77/rosecreek). If GitHub requests credentials, use your configured Git credential manager or GitHub CLI.

```sh
git --version
nvm --version
nvm install 26.15.1
nvm use 26.15.1
node --version
npm --version
```

Expect Node.js `v26.15.1` and npm `12.2.3`. If npm differs, run `npm install --global npm@12.2.3` after selecting Node with nvm. Repeat `nvm use 26.15.1` in each new terminal.

## 2. Get the code and install dependencies

From the parent directory where you keep projects, run the following. For an existing checkout, skip the clone and change into the repository root.

```sh
git clone https://github.com/lawrence77/rosecreek.git
cd rosecreek
npm ci --no-audit
npm ls nx @angular/cli @angular/core typescript @nestjs/core --depth=0
```

Run all remaining commands from the directory containing `nx.json`. The install replaces `node_modules` with the versions in `package-lock.json`. Keep the lockfile and install development dependencies. Do not copy installed packages from another machine.

| Local package | Version after the upgrade |
| --- | --- |
| Nx | 24.2.1 |
| Angular CLI | 22.3.2 |
| Angular core | 22.3.4 |
| TypeScript | 6.0.3 |
| NestJS core | 12.8.0 |

Use `npx nx`, `npx ng`, and `npx tsc` for the workspace tools. No global CLI installs are required. Keep TypeScript on the locked 6.x release. TypeScript 7 prevented the lint tooling from loading and falls outside this Angular compiler's supported range.

## 3. Verify the installation

```sh
NX_DAEMON=false npx nx run-many -t build --skip-nx-cache
```

Expect six successful builds covering the Angular web app, NestJS API, and four libraries. Peer dependency and deprecation warnings appeared during installation on the reference machine. Check the exit status and build results before changing dependencies.

## 4. Start development

In one terminal, start the API.

```sh
npx nx serve rosecreek-api
```

In a second terminal at the repository root, select Node and start Angular.

```sh
nvm use 26.15.1
npx nx serve rosecreek-web
```

Open [the web app](http://localhost:4200/) and [the API greeting](http://localhost:3000/v0). The API should return `{"message":"Hello API"}`. This check needs no database or cloud credentials. Dogs, litters, inquiries, authentication, and file handling are currently disabled in the API. Stop each server with Ctrl+C.

## Troubleshooting

- **Old versions or invalid packages** — Check `node --version` and `npm --version`, then rerun `npm ci --no-audit` after switching branches or pulling a changed lockfile. If npx offers to download Nx, cancel and check that the install completed in the repository root.
- **Stale Nx project graph** — Stop the servers, run `npx nx reset`, and retry the build in step 3.
- **Wrong port** — The API uses `PORT` if set and otherwise listens on 3000. Its CORS configuration expects the frontend at `http://localhost:4200`. Free that port if Angular offers another one.
- **Lint failures** — Check the frontend separately with `npx nx lint rosecreek-web`. Four Angular libraries had outstanding lint errors at the time of the upgrade.
- **Nx Cloud 401** — The workspace is disconnected from Nx Cloud. Both servers still responded locally. To skip remote caching, run `export NX_NO_CLOUD=true` in each terminal before starting Nx.
