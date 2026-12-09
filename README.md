# Delivery Service — Chat

An admin-side chat screen for a delivery service. It shows a single conversation between a supplier and a customer, mixes plain text messages with structured order cards, and lets the supplier reply from the same screen.

This is a focused example repository: it contains the chat screen and the infrastructure it needs, not a complete admin application.

## Features

- Single conversation view with sender roles, day separators and timestamps.
- Two message kinds: plain text and an order card (customer, schedule, location, products, total).
- Message composer with submitting state and an error toast.
- Infinite scroll over the message history.
- Realtime updates over Pusher: incoming messages are prepended and announced with a toast.
- Account layout with navigation, current company and authenticated-user guard.
- English localization through `next-i18next`, one namespace per component.
- Server-side data loading with Redux state hydration.

## Stack

- Next.js 12 (pages router), React 17, TypeScript
- Redux with `deox`, `redux-saga` and `next-redux-wrapper`
- SCSS modules
- Axios services and `class-transformer` DTOs
- Pusher Channels
- `next-i18next`

## Getting started

Requires Node.js 16+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000 — the root route redirects to `/chat/1`.

### Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the REST API |
| `NEXT_PUBLIC_PUSHER_AUTH_URL` | Broadcasting authentication endpoint |
| `NEXT_PUBLIC_PUSHER_CLUSTER` | Pusher cluster |
| `NEXT_PUBLIC_PUSHER_APP_KEY` | Pusher application key |

The screen expects an authenticated session (cookies written by the auth service) and a reachable API. Without them it renders an empty conversation and the layout redirects to the sign-in route.

The order card links to `/orders/{id}`; the orders area itself is outside the scope of this example.

## Project structure

```
src/
  pages/
    _app.tsx
    index.tsx
    chat/[id]/index.tsx
  components/
    common/{list,subtitle-back}
    layout/account
    pages/messages/{list,item,item-container,item-form,order-item}
    ui-kit/{box,button,form,icon,logout}
  store/
    auth, profile, broadcasting
    pages/messages
  services/          # api client, conversation, message, broadcasting, profile
  models/            # DTOs for conversations, messages, orders, users, companies
  enums/ types/ utils/ hooks/ interceptors/ configurations/ styles/
public/
  i18n/en/           # component and page translations
  images/            # icon sprite
  fonts/             # Poppins
```

## How it works

- `getStaticProps` dispatches `MessagesPageActions.initForServer`, waits for the conversation and the first page of messages, then hydrates that state into the client store.
- `useEntityPageParams` initializes the page from the route id and resets it on unmount.
- The message list requests the next page when scrolled; the API returns newest first and the list renders bottom-up.
- Sending a message dispatches `createMessage`; the saga posts it and prepends the response.
- Pusher events flow through the broadcasting store and are prepended to the same list.
- `class-transformer` maps API payloads into DTOs with `excludeAll`, so only explicitly exposed fields reach the components.

## Scripts

```bash
npm run dev      # development server
npm run build    # production build and type check
npm run start    # serve the production build
```

ESLint and Prettier are intentionally not configured in this example.