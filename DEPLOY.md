# Deploying with GitLab CI/CD

This project includes a GitLab CI/CD pipeline (`.gitlab-ci.yml`) so you can deploy new changes by pushing to GitLab.

---

## What the pipeline does

1. **install** – Installs dependencies with `pnpm install`.
2. **lint** – Runs `pnpm run lint` (allowed to fail; change `allow_failure` in `.gitlab-ci.yml` if you want to block on lint).
3. **build** – Runs `pnpm run build` and saves the `.next` build and `public/` as artifacts.
4. **deploy** – Manual job (run from GitLab UI when you want to deploy). You add your own deploy steps here.

---

## One-time setup

### 1. Push code to GitLab

- Create a new project on GitLab (or use an existing one).
- Add the remote and push:

  ```bash
  git remote add origin https://gitlab.com/YOUR_USERNAME/YOUR_REPO.git
  git push -u origin main
  ```

### 2. Enable CI/CD

- In your GitLab project: **Settings → General → Visibility** – ensure CI/CD is enabled.
- Pipeline runs automatically on every push to `main` (or `master`).

### 3. (Optional) Configure deploy

The **deploy** job is `when: manual` and currently only echoes a message. Choose one of the options below and edit the `script` in the `deploy` job in `.gitlab-ci.yml`.

---

## Deploy options

### Option A: Vercel (easiest for Next.js)

1. In [Vercel](https://vercel.com), import your **GitLab** repo (not GitHub). Vercel will deploy on every push; you may not need the deploy job in GitLab at all.
2. If you prefer to deploy from GitLab CI instead:
   - In Vercel: **Settings → Access Tokens** – create a token.
   - In GitLab: **Settings → CI/CD → Variables** – add:
     - `VERCEL_TOKEN` (masked)
     - `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` (from Vercel project settings).
   - In `.gitlab-ci.yml`, uncomment the Vercel lines in the `deploy` job and run the pipeline.

### Option B: Your own server (Node.js)

1. On the server: install Node 20+ and pnpm; create a directory, e.g. `/var/www/portfolio`.
2. In GitLab: **Settings → CI/CD → Variables** – add:
   - `SSH_PRIVATE_KEY` – your deploy key (private key).
   - `DEPLOY_HOST` – e.g. `user@your-server.com`.
3. In `.gitlab-ci.yml`, in the `deploy` job:
   - Uncomment the `rsync` example (install `openssh-client` and `rsync` in the job if needed).
   - Or: build in CI, upload `.next` + `package.json` + `pnpm-lock.yaml` as artifact; on the server pull artifact, run `pnpm install --prod` and `pnpm start` (and use a process manager like systemd or PM2).

### Option C: GitLab Pages (static site only)

Next.js would need to be configured for static export (`output: 'export'` in `next.config.mjs`). That limits some Next.js features (e.g. API routes, SSR). If you switch to static export:

- In `.gitlab-ci.yml`, add a Pages job that publishes the `out/` folder.
- In GitLab: **Settings → Pages** – enable and set the branch/job that produces `out/`.

---

## How to deploy a new change

1. Edit content/code locally (see **CONTENT_GUIDE.md** for where to change things).
2. Commit and push to GitLab:

   ```bash
   git add .
   git commit -m "Update contact info and hero text"
   git push origin main
   ```

3. In GitLab: **Build → Pipelines** – the pipeline runs automatically. Wait for **build** to pass.
4. If you use the **deploy** job: open the pipeline, click **Play** on the **deploy** job to run it.

---

## Quick reference

| Task              | Where / action                                      |
|-------------------|-----------------------------------------------------|
| Change content    | See **CONTENT_GUIDE.md** (files and search terms).  |
| Run pipeline      | Push to `main` (or the branch configured in rules). |
| Run deploy manually | Pipelines → select pipeline → Play on **deploy**. |
| Build artifacts   | Pipelines → select pipeline → **build** job → Browse. |
