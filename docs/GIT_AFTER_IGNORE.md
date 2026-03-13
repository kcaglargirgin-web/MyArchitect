# After adding .gitignore – reset and re-add

If you already ran `git add .` and Git is tracking `node_modules` (and showing lots of warnings), do this **in your project folder in PowerShell**:

1. **Unstage everything** (keeps your files, just removes them from the next commit):
   ```powershell
   git reset
   ```

2. **Add again** – now `.gitignore` will exclude `node_modules`, `.next`, etc. You should only see your source files:
   ```powershell
   git add .
   ```

3. **Check what will be committed** (optional):
   ```powershell
   git status
   ```
   You should see your app code (e.g. `app/`, `components/`, `content/`, `next.config.js`, etc.) and **not** `node_modules` or `.next`.

4. **Commit**:
   ```powershell
   git commit -m "Initial commit"
   ```

After this, you can push to GitHub as in the deploy guide. The LF/CRLF warnings were from files in `node_modules`; with `.gitignore` in place, those folders are no longer tracked.
