# Deploy MyArchitect – Step by Step

Choose **one** of the two paths below. Both are free.

---

## Path 1: Vercel (easiest – connect repo and deploy)

**Time:** about 5 minutes  
**Result:** Live URL like `myarchitect-xxxx.vercel.app` (you can add a custom domain later).

### Step 1: Put your code on GitHub

1. If you don’t have a GitHub account: go to [github.com](https://github.com) and sign up (free).
2. Create a new repository:
   - Click **“New”** (or **“+”** → **“New repository”**).
   - Name it e.g. `MyArchitect`.
   - Choose **Public**.
   - Do **not** add a README, .gitignore, or license (you already have a project).
   - Click **“Create repository”**.
3. On your PC, open PowerShell in your project folder:
   ```powershell
   cd "C:\Users\Girgin Kemal\OneDrive - The Boston Consulting Group, Inc\Desktop\BCG\MyArchitect"
   ```
4. If this folder is **not** yet a Git repo, run:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   ```
5. Connect to GitHub and push (replace `YOUR_USERNAME` and `MyArchitect` with your GitHub username and repo name):
   ```powershell
   git remote add origin https://github.com/YOUR_USERNAME/MyArchitect.git
   git branch -M main
   git push -u origin main
   ```
   If GitHub asks for login, use your username and a **Personal Access Token** as password (Settings → Developer settings → Personal access tokens).

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com).
2. Click **“Sign Up”** and choose **“Continue with GitHub”**. Authorize Vercel to access GitHub.
3. After login, click **“Add New…”** → **“Project”**.
4. You should see your GitHub repo (e.g. **MyArchitect**). Click **“Import”** next to it.
5. On the import screen:
   - **Framework Preset:** Next.js (should be auto-detected).
   - **Root Directory:** leave blank.
   - **Build Command:** `npm run build` (default).
   - **Output Directory:** leave default.
   - Click **“Deploy”**.
6. Wait 1–2 minutes. When it’s done you’ll see **“Congratulations!”** and a link like `https://myarchitect-xxxx.vercel.app`. That’s your live site.

**Done.** Every time you push to `main` on GitHub, Vercel will automatically rebuild and update the site.

---

## Path 2: Static site (GitHub Pages or Cloudflare Pages)

**Time:** about 10 minutes  
**Result:** Live URL like `YOUR_USERNAME.github.io/MyArchitect` (GitHub) or `myarchitect.pages.dev` (Cloudflare). No server, no API – just static files.

### Step 2a: Enable static export and build

1. Open **`next.config.js`** in your project.
2. Change the config so it looks like this (uncomment the `output` line):
   ```js
   const nextConfig = {
     reactStrictMode: true,
     output: 'export',
   };
   ```
3. In PowerShell, in your project folder, run:
   ```powershell
   npm run build
   ```
4. When it finishes, you’ll have a folder named **`out`** in your project. That folder is your whole site (HTML, CSS, JS). You will upload **the contents** of `out` (not the `out` folder itself) to the host.

### Step 2b: Host on GitHub Pages

1. Push your code to GitHub (same as Path 1, Step 1) **including** the change to `next.config.js` and the built `out` folder if you want, or you can add `out` to `.gitignore` and build on the server – for GitHub Pages we’ll use **Actions** to build and deploy so you don’t need to commit `out`.

2. In your repo on GitHub, go to **Settings** → **Pages**.
3. Under **“Build and deployment”**:
   - **Source:** select **“GitHub Actions”**.
4. **Important for GitHub Pages:** Your site will be at `https://YOUR_USERNAME.github.io/MyArchitect/`, so the app must know it runs under `/MyArchitect`. In **`next.config.js`** set:
   ```js
   const nextConfig = {
     reactStrictMode: true,
     output: 'export',
     basePath: '/MyArchitect',  // use your repo name; omit if repo is YOUR_USERNAME.github.io
   };
   ```
   Then run `npm run build` again. If your repo name is different, use that name in `basePath` (e.g. `basePath: '/my-architect'`). For local dev you can temporarily comment out `basePath` so the app runs at `http://localhost:3000/`.

5. In your project, create the folder **`.github/workflows`** and add a file **`deploy.yml`** with this content (replace `MyArchitect` with your repo name if different):
   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   permissions:
     contents: read
     pages: write
     id-token: write
   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: '20'
             cache: 'npm'
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: ./out
     deploy:
       needs: build
       environment:
         name: github-pages
         url: ${{ steps.deploy.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - id: deploy
           uses: actions/deploy-pages@v4
   ```
6. Commit and push:
   ```powershell
   git add .github/workflows/deploy.yml next.config.js
   git commit -m "Add GitHub Pages deploy"
   git push
   ```
7. On GitHub, go to **Actions** and run the workflow if it didn’t run automatically. After it succeeds, open **Settings** → **Pages**. Your site will be at:
   `https://YOUR_USERNAME.github.io/MyArchitect/`  
   (GitHub may show the exact URL; the first deploy can take a couple of minutes.)

**Note:** For GitHub Pages, your app must work under a **subpath** (e.g. `/MyArchitect/`). If your app uses the root `/`, you need to set `basePath: '/MyArchitect'` in `next.config.js` and rebuild. If you prefer a root URL like `yourname.github.io`, use a **separate** repo named `YOUR_USERNAME.github.io` and deploy the `out` contents there (then the site is at `https://YOUR_USERNAME.github.io`).

### Step 2c: Host on Cloudflare Pages (root URL, no subpath)

1. Do **Step 2a** (enable `output: 'export'` and run `npm run build`).
2. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Pages** → **Create a project** → **Upload assets**.
3. Drag and drop **the contents** of your **`out`** folder (all files and folders inside `out`, not the `out` folder itself) into the upload area.
4. **Project name:** e.g. `myarchitect`. Click **Deploy**.
5. When it’s done, your site is at `https://myarchitect.pages.dev` (or the name you chose).

To update the site later: run `npm run build` again and upload the new contents of `out` the same way (or connect your GitHub repo to Cloudflare Pages and set build command to `npm run build` and output directory to `out` so it deploys on every push).

---

## Quick comparison

| Step-by-step | Path 1: Vercel | Path 2: Static (e.g. Cloudflare) |
|--------------|----------------|-----------------------------------|
| 1 | Push code to GitHub | Enable `output: 'export'`, run `npm run build` |
| 2 | Connect repo on Vercel, Deploy | Upload contents of `out` to Cloudflare (or use GitHub + GitHub Pages) |
| Result | `myarchitect-xxx.vercel.app` | `myarchitect.pages.dev` or `username.github.io/MyArchitect` |

**Easiest:** Path 1 (Vercel).  
**No server at all:** Path 2 (static export + Cloudflare or GitHub Pages).
