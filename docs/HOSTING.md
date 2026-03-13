# Hosting MyArchitect

MyArchitect is a **Next.js 14** app. The live experience is **UI only**: pages and a clickable interface. No API is used by the app; content comes from the codebase at build time. So you can host it as a **fully static site** (no server, no API) on any free static host.

(There is an optional `/api/export-briefs` route only if you want to “Export all content as markdown” for the refinement workflow—nothing in the UI calls it, so you don’t need it on the live site.)

---

## Option A: **Static export** (free, no server)

Best if you want **zero cost** and don’t need the export endpoint on the live URL.

1. Enable static export in `next.config.js`: uncomment `output: 'export'` (see next.config.js). If you have an `app/api` route, remove or skip it—static export doesn’t support API routes.
2. Run `npm run build` → the site is in the `out` folder.
3. Upload the contents of `out` to:
   - **GitHub Pages** (free)
   - **Cloudflare Pages** (free)
   - **Netlify** (drag-and-drop the `out` folder, or connect Git and set Publish directory to `out`)
   - **Vercel** (with static export, also free)

No server, no API, just HTML/CSS/JS. Works everywhere.

---

## Option B: **Vercel** (free, full Next.js)

Use this if you want to keep the optional export API or prefer “connect repo and deploy” with no config.

- **Cost:** Free on the Hobby plan. No credit card required.
- **What you get:** Full Next.js, HTTPS, global CDN, deploy on every git push.

**Steps:** Push code to **GitHub** → [vercel.com](https://vercel.com) → Sign in with GitHub → **Add New Project** → Import repo → Deploy. You get a URL like `myarchitect-xxx.vercel.app`. No config changes needed.

---

## Alternative: **Netlify** (free)

- **Cost:** Free tier (100GB bandwidth, 300 build minutes/month).
- **What you get:** Full Next.js via Netlify’s Next.js runtime; API routes work.

**Steps:**

1. Push code to GitHub.
2. [netlify.com](https://netlify.com) → Add new site → Import from Git.
3. Build command: `npm run build`, Publish directory: `.next` (or leave auto-detected).
4. Deploy.

---

## AWS: **Amplify Hosting**

- **Cost:** Free tier includes 1000 build minutes/month, 15GB storage, 15GB data transfer. Beyond that you pay (build minutes, storage, transfer). For a low-traffic site it can stay free or a few dollars/month.
- **Why it can add up:** Build minutes, data transfer, and if you add auth/API (Lambda, etc.) you pay per request. For “just host the app” it’s often more expensive and more setup than Vercel/Netlify.

**If you still want AWS:** Use **Amplify Hosting** (not raw S3 for this app, because you have an API route). Connect the repo, Amplify builds and hosts the Next.js app and runs the API as serverless.

---

## Fully static (free, but you lose the Export API)

If you **don’t need** the “Export content briefs” feature on the live site, you can build a **static export** and host it for free on:

- **GitHub Pages**
- **Cloudflare Pages**
- **Supabase Storage** (you can serve static files, but Supabase is not a “host your Next.js app” product—it’s a backend. For static files only, Cloudflare or GitHub Pages are simpler.)

**Trade-off:** With static export, `/api/export-briefs` will **not** work on the hosted site (no server). You can still run the app locally and use the export there, or run a separate one-off script to generate the markdown.

To enable static export:

1. In `next.config.js` add: `output: 'export'`.
2. Run `npm run build` → output goes to the `out` folder.
3. Upload the contents of `out` to GitHub Pages (gh-pages branch or GitHub Actions), or to Cloudflare Pages, or to any static host.

**Note:** Supabase is great for **databases, auth, and storage**. It doesn’t “host” a Next.js app. You could put the static files in a Supabase Storage bucket and serve them, but you’d have to configure public access and possibly a CDN. For “free static hosting,” **Cloudflare Pages** or **GitHub Pages** are simpler.

---

## Summary

| Option            | Cost   | Ease        |
|------------------|--------|-------------|
| **Static export** (GitHub Pages, Cloudflare Pages, Netlify `out`) | Free | Build `out`, upload |
| **Vercel**        | Free   | Connect repo, deploy |

**Recommendation:** For a UI-only, clickable site, **static export** is enough: uncomment `output: 'export'` in `next.config.js`, run `npm run build`, upload the `out` folder to GitHub Pages or Cloudflare Pages. No API, no server, no cost.
