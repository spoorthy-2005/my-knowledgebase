# Article Page Debug Report

## File
- app/articles/[slug]/page.tsx

## Fixes applied
- import required component:
  - `import { PrismicRichText, PrismicText } from "@prismicio/react";`
- add typing for field:
  - `import type { RichTextField } from "@prismicio/client";`
- enforce titleContent type:
  - `const titleContent: string | RichTextField = ...`

## Behavior now
- if title is string: render raw text
- if title is rich text array: `PrismicText` correctly renders it
- fallback to `Untitled` if no title

## Verification
- run `npm run build` / `next build` to confirm success
