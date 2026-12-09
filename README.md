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
- `src/mocks/chat.ts` — synthetic conversations used by the demo mode.

## Demo mode

The extracted code keeps the mock switches that were used for screenshots:

- `USE_MOCK_AUTH` in `src/components/layout/account/account.tsx` signs in a fictional user.
- `USE_MOCK_DATA` in `src/services/conversation.ts` and `src/services/message.ts` serves `src/mocks/chat.ts` instead of calling the API.

Thanks to this, the page runs without a backend. Set the switches to `false` to use the HTTP services.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the root route redirects to `/chat/1`.

Copy `.env.example` to `.env.local` and fill in real values only if you switch off the mock mode.

## Notes on anonymization

The source application belonged to a specific client and is not included here. The following was changed:

- project, brand and company names;
- domains and API hosts (replaced with `example.com`);
- API keys, Pusher credentials and error-tracking configuration (removed; see `.env.example`);
- company logo (replaced with a neutral placeholder);
- mock customer phone numbers and addresses.

Synthetic names and messages in `src/mocks/chat.ts` are fictional and are used only for the demo.

## Deliberate differences from the original app

- Page stores, services, forms and modals for other screens (orders, supplies, couriers, settings, authentication) are not included; barrels only re-export what the chat page needs.
- The account layout menu lists the single route available in this repository.
- `src/pages/index.tsx` is a small redirect so the extracted page is reachable at the root URL.