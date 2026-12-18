# Project map for agents

A one-page product site template in an Apple-like style. The text and images are placeholders. Next.js (App Router), TypeScript, plain CSS. No backend. The interface is in English.

## Where to change things

| Request | File | Look for |
| --- | --- | --- |
| Name, SEO, currency, email | `content/site.ts` | `site` |
| Menu and header button | `content/site.ts` | `navigation`, `headerButton` |
| Hero text and buttons | `content/site.ts` | `hero` |
| Hero images | `content/site.ts` | `heroLaptop`, `heroPhone` |
| Cards that scroll sideways | `content/site.ts` | `highlights`, `highlightCards` |
| Features with large images | `content/site.ts` | `features`, `featureList` |
| Paragraphs | `content/site.ts` | `story` |
| Finishes, sizes, add-ons, prices | `content/site.ts` | `configurator`, `finishes`, `sizes`, `extras` |
| Specs | `content/site.ts` | `specs`, `specList` |
| Questions and answers | `content/site.ts` | `faq`, `questions` |
| Closing call to action, footer | `content/site.ts` | `closing`, `footerColumns`, `footer` |
| Section order, removing a section | `app/page.tsx` | |
| Section markup | `components/<Section>.tsx` | |
| Laptop and phone mockups | `components/Device.tsx`, `app/globals.css` | `.laptop`, `.phone` |
| Colors and font, dark theme | `app/globals.css` | `:root` |
| Placeholder and device colors | `app/globals.css` | `[data-tone]` |

## Rules

- Change text and numbers only in `content/site.ts`, do not write them in components. All text is in English.
- New list item: copy a neighboring object and give it a unique `id`. Do not change existing `id` values.
- Your own image instead of a placeholder: put the file in `public` and add `src: "/name.jpg"` next to `alt` and `size`. The placeholder disappears on its own. The `view` field in `featureList` only sets the close-up for the placeholder.
- Prices are numbers without a currency. The currency is set once in `site.currency`.
- Take colors from the `:root` variables, otherwise the dark theme breaks. Add a new `tone` to both `content/types.ts` and `app/globals.css`.
- When you remove a section from `app/page.tsx`, also remove links to it from `navigation`, `footerColumns` and buttons.
- The email appears in `site.email` and in the `mailto:` links in `closing` and `footerColumns`. Change them together.

## Checks

```bash
npm run typecheck && npm run build
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
