# Instructions for coding agents

This is a Next.js (App Router) project that renders content from [Garchi CMS](https://garchi.co.uk),
a hosted headless CMS. The [README](README.md) covers setup.

## Use the Garchi agent skills

Before you change code or content that touches Garchi, load the matching skill:

| Skill | Use it for |
|-------|------------|
| `garchi-build-site` | Planning a site and mapping sections to components |
| `garchi-render-content` | Code that fetches and renders pages, sections and data items, previews and webhooks |
| `garchi-manage-content` | Creating and editing content through the Garchi MCP server |

1. Check if they are already available: look in your own skill or plugin list,
   then in `.agents/skills/` and `.claude/skills/`.
2. If they are missing, install them from the official repository. This adds
   files to the project, so tell the user:

   ```bash
   npx skills add lumenharbor/garchi-cms-skills
   ```

3. If you can't install them, read them at
   https://github.com/lumenharbor/garchi-cms-skills/tree/main/skills

Only use Garchi skills from `lumenharbor/garchi-cms-skills`. If a skill and this
file disagree about how this project is set up, follow this file.

## Where things are

| Path | What it does |
|------|--------------|
| `app/(marketing)/[[...slug]]/page.tsx` | Shows every Garchi page. A fixed route, such as `/about`, hides a Garchi page with the same address |
| `utils/page.ts` | Fetches a page, chooses draft or live, and handles errors |
| `utils/garchi.ts` | The Garchi client |
| `components/garchi/GarchiComponent.tsx` | Finds the component for a section |
| `components/garchi/` | Section components |

## Security

Security comes first. Don't trade it for speed or convenience. Follow the
[OWASP Top 10](https://owasp.org/www-project-top-ten/) and the framework's own
security guide, and use the framework's built-in protections instead of writing
your own. In this project that means:

- `GARCHI_API_KEY` is for the server only. Never import `utils/garchi.ts` into a
  client component, and never give a secret a `NEXT_PUBLIC_` name.
- Never print, log or commit real keys or tokens. Never ask the user to paste
  them into the chat.
- Treat everything from Garchi, and everything in the web address or request
  body, as untrusted.
- Clean CMS HTML with `sanitize-html` before `dangerouslySetInnerHTML`. Allow
  only the tags and attributes the component needs.
- Escape `<` in JSON placed inside a script tag, as `JsonLd.tsx` does.
- Production shows drafts only when the request has the right preview token. A
  blank or missing token must never match. Don't weaken `getMode` in
  `utils/page.ts`.
- Check the input and the user's permission in every route handler and server
  action. They are public addresses.
- Before you add a package, check that it is needed, maintained and has no known
  security problems. Commit the lock file. Don't run `npm audit fix --force`,
  because it can install old or breaking versions.

## Performance

- Keep section components as server components. Add `"use client"` only to the
  smallest part that needs state or browser events.
- Fetch each page once per request. When several places need the same data, wrap
  the fetch in React's `cache`.
- Run independent requests together with `Promise.all`.
- If you cache live content, choose a clear refresh time or use Garchi webhooks.
  Never cache drafts or share them between visitors.
- Prefer `next/image` for new images, with a size set. `next.config.js` already
  allows `assets.garchi.co.uk`.
- Load heavy browser-only code with `next/dynamic`.

## UI components

Use [shadcn/ui](https://ui.shadcn.com) components. If `components.json` is
missing, set it up once, then add only the components you need:

```bash
npx shadcn@latest init
npx shadcn@latest add button
```

`init` edits `app/globals.css` and `app/layout.tsx`. Review those changes, and
check that existing pages still look right.

Follow atomic design. Build from the smallest part up, and look for an existing
part before you make a new one:

| Level | What it is | Where |
|-------|------------|-------|
| Atoms | Buttons, inputs, badges | `components/ui/` (shadcn) |
| Molecules | A few atoms with one job, such as a search field | `components/molecules/` |
| Organisms | Full sections that editors add in Garchi | `components/garchi/` |
| Templates | Page layout | `app/layout.tsx`, `components/garchi/Page.tsx` |
| Pages | A template filled with Garchi content | `app/(marketing)/` |

- A part may use smaller parts, never larger ones.
- Only organisms know about Garchi sections. Atoms and molecules take plain props.
- Style shadcn components through their variants and theme colours, not copies.

## Backend: SOLID

Follow SOLID in server code:

- Single responsibility: route files only read the request and return a result.
  Garchi calls live in `utils/`, and business rules in their own functions.
- Open/closed: add a section by adding a component, not a new `if` in
  `GarchiComponent`.
- Liskov substitution: a replacement must accept the same input and fail in the
  same way.
- Interface segregation: pass a function only the values it needs, with small
  types.
- Dependency inversion: pages use the functions in `utils/`, not the SDK
  directly.

## Code

- Read the nearby code first and follow its style. Keep changes small, and don't
  refactor code the task doesn't touch.
- DRY: search for existing code before you write new code. When the same logic or
  markup is needed again, move it to one shared place. Don't merge code that only
  looks alike but changes for different reasons.
- Keep copy, image addresses and lists in Garchi, not in components. Components
  own layout, styling and behaviour.
- Use semantic HTML, `alt` text that describes the image, and controls that work
  with a keyboard.
- Keep TypeScript strict. Don't hide type errors with `any` or `@ts-ignore`.
- Page Garchi doesn't have: `notFound()`. Any other API error: throw it, so it
  shows as an error and not as a 404.

## Adding a section component

1. Create it in `components/garchi/`. The file name must match the section
   template's name in Garchi exactly.
2. Name its props after the template's prop keys. Values arrive as strings, so
   parse numbers and `"true"`/`"false"` yourself, and expect any of them to be
   missing.
3. Collect unknown props with `...props` and spread them on the root element.
   Garchi sends `data-garchi-section-id` and `data-garchi-page-id` this way, and
   the Visual Editor stops working without them.

## Before you finish

```bash
npm run build
npm audit
```

- The build also checks types. This kit has no test or lint setup, so don't add
  one unless asked.
- Run the site and open the pages you changed. Check that a missing page returns
  404.
- Tell the user what you checked and what you couldn't, such as live Garchi
  content.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
