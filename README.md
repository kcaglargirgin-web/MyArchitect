# MyArchitect

Production-ready, clickable educational web app: an **architecture encyclopedia** that teaches one foundation concept—**everything is a modular BLACK BOX** with clear **Ingress**, **Egress**, and **Contract**, plus NFR implications.

## Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**If dev crashes with `EINVAL: invalid argument, readlink` (Windows/OneDrive):** Delete the `.next` folder and start again: `Remove-Item -Recurse -Force .next` (PowerShell), then `npm run dev`. Keeping the project outside OneDrive or excluding `.next` from sync can prevent recurrence.

- **Build for production:** `npm run build`
- **Start production server:** `npm start`

## Project structure

- **`/app`** — Next.js App Router pages: Foundation (home), Map, Topic detail, Glossary, Compare.
- **`/components`** — Reusable UI: Logo, BlackboxDiagram, TopicGrid, SubtopicNav, NfrTable, TradeoffMatrix, ToolingList, TechStackBlock, SearchBar, FilterBar, BlackboxLens, IntegrationNotice, Header, VersionBanner.
- **`/content`** — Single source of truth:
  - **`types.ts`** — TypeScript types for topics, subtopics, NFR, tradeoffs, tools.
  - **`topics.ts`** — Main headings and subheadings (taxonomy) and content blocks; UI renders from this.
  - **`glossary.ts`** — Glossary terms derived from the content model.

## How to add or edit content

1. **Topics and subtopics**  
   Edit **`content/topics.ts`**:
   - Add or change `MainTopic` entries: `id`, `title`, `slug`, `shortDescription`, `subtopics`.
   - Each subtopic uses the helper `subtopic(id, title, overrides)`. Override any field: `whatItIs`, `whyItExists`, `blackboxView`, `bestPractices`, `tools`, `risksIfMissing`, `tradeoffs`, `nfrImpact`, `antiPatterns`, `guardrails`.

2. **Section structure**  
   Every subtopic follows the same sections (A–I): What it is, Why it exists, Blackbox view, Best practices by deployment model, Tools, Risks, Win vs Lose, NFR impact, Anti-patterns & guardrails. Adjust the `SubtopicSection` component in **`components/SubtopicSection.tsx`** if you add new section types.

3. **Tool lists**  
   Tools are per-subtopic in `content/topics.ts` under `tools: ToolItem[]`. Each item has `name`, `category`, `why`. Keep tool lists configurable here; the **ToolingList** component renders them. To add a new category or change layout, edit **`components/ToolingList.tsx`**.

4. **Tech stack examples**  
   At the end of each subsection a collapsible “Tech stack example (2026)” block shows tools by deployment model (on-prem, cloud, multi-cloud, hybrid) and whether they are open source. In **`content/topics.ts`**, pass `techStackExamples` in the subtopic overrides: an array of `{ name, category?, deploymentModels, isOpenSource, note? }`. If omitted, the default list in `defaultTechStackExamples` is used. Override with a subtopic-specific list (e.g. REST, Streaming) for relevant tools.

5. **Glossary**  
   Glossary is auto-generated from the content model in **`content/glossary.ts`**. To add explicit definitions, extend `getGlossaryTerms()` or add a separate key-value map and merge it there.

6. **Integration.pdf**  
   When **Integration.pdf** is present in the repo, you can add light parsing (e.g. extract headings and key bullets) and inject the result into the Ingestion and Integration & Interface Fabric topic content. Until then, **`components/IntegrationNotice.tsx`** shows a placeholder: “TODO: Drop Integration.pdf to enrich this section.”

## How to extend

- **New main heading** — Add a new object to the `topics` array in **`content/topics.ts`** with the same shape (id, title, slug, shortDescription, subtopics). The Map and topic detail pages will pick it up.
- **New deployment model** — Extend the `DeploymentModel` type and `bestPractices` in **`content/types.ts`** and **`topics.ts`**; update **FilterBar** and **Compare** page options.
- **New NFR dimension** — Add a column to `NfrImpact` in **`content/types.ts`**, then update **NfrTable**, **SubtopicSection**, and the Compare page table.
- **Styling** — Global theme and blueprint grid are in **`app/globals.css`** (CSS variables). Tweak `--accent`, `--bg-*`, and grid/background there.

## Quality and accessibility

- Concise, consulting-grade copy; structured bullets.
- Reusable components; content driven by the data model.
- Skip link, semantic HTML, ARIA where needed, keyboard navigation.
- Responsive layout; topic page stacks on small screens.
- Version and “last updated” in **`components/VersionBanner.tsx`** (static is fine).

## Tech stack

- **Next.js 14** (App Router), **React 18**, **TypeScript**.
