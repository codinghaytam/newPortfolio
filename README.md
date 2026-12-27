# Mohamed Haytam Soukrati — Portfolio

Personal portfolio built with Next.js 15, React and Tailwind CSS.

## Where things are

- `app/content.ts` holds all the facts: jobs, projects, skills, education. Edit this file to change what the site says.
- `app/page.tsx` lays out the sections.
- `app/components/untangle.tsx` is the hero animation: scattered facts on tangled threads become a record.
- `app/components/profile-data.tsx` adds the same facts as JSON-LD for search engines.
- The contact form sends through [Web3Forms](https://web3forms.com).

## Running locally

```bash
pnpm install
cp .env.example .env   # then fill in your keys
pnpm dev
```

Open http://localhost:3000.

## Environment variables

| Name | Purpose |
|------|---------|
| `WEB3FORMS_ACCESS_KEY` | Access key used by the contact form |

Never commit `.env` — set these variables in your hosting provider's dashboard instead.
