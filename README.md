# Delivery Service — Chat

A single-conversation chat screen extracted from a delivery-service admin front end and anonymized for portfolio review. The repository contains only the code required to render and operate that screen; unrelated pages were removed.

## Stack

- Next.js 12 (pages router) with TypeScript
- Redux (`deox`, `redux-saga`, `next-redux-wrapper`)
- SCSS modules
- `next-i18next`
- Axios services with `class-transformer` DTOs
- Pusher for realtime message delivery

## The page

`/chat/[id]` renders one conversation:

- `src/pages/chat/[id]/index.tsx` — server-side data loading (`getStaticProps` + `getStaticPaths`), page shell.
- `src/store/pages/messages` — page-level actions, reducer, sagas, selectors.
- `src/components/pages/messages` — message list, text message, order message, sender form.
- `src/components/layout/account` — shared account layout (sidebar, header).
- `src/services` — API client, conversation/message services, realtime broadcasting.
- `src/models` — DTOs used by the page.

The page always talks to the real API: conversation and message data come from the endpoints configured in `NEXT_PUBLIC_API_URL`, and an authenticated session (cookies) is required.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Fill in the API and Pusher values in `.env.local`. Open http://localhost:3000 — the root route redirects to `/chat/1`, which is rendered once the API responds.

## Notes on anonymization

The source application belonged to a specific client and is not included here. The following was changed:

- project, brand and company names;
- domains and API hosts (replaced with `example.com`);
- API keys, Pusher credentials and error-tracking configuration (removed; see `.env.example`);
- company logo (removed).

## Deliberate differences from the original app

- Page stores, services, forms and modals for other screens (orders, supplies, couriers, settings, authentication) are not included; barrels only re-export what the chat page needs.
- The account layout menu lists the single route available in this repository.
- `src/pages/index.tsx` is a small redirect so the extracted page is reachable at the root URL.