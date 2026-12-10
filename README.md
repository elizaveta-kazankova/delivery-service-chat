# Delivery Service Chat (Next.js + Redux)

An anonymized, production-derived example of a single-conversation chat screen built with the Next.js pages router. It shows a supplier-to-customer conversation with text messages and order cards, paged history, realtime updates and message sending. Product-specific naming, branding, mock data and credentials were removed.

## Features

- Single conversation view with sender roles, day separators and timestamps.
- Text messages and structured order cards (customer, schedule, location, products, total).
- Message composer with submitting state and toast errors.
- Infinite scroll over paged message history.
- Realtime message delivery over WebSocket.
- Conversation header with the customer name and back navigation.
- Server-side data loading with Redux state hydration.
- English localization through `next-i18next` namespaces.
- Real API only: no mock mode, no fixtures.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 12 (pages router), React 17, TypeScript |
| State | Redux, `deox`, `redux-saga`, `next-redux-wrapper` |
| API | Axios, `class-transformer` DTOs |
| Realtime | WebSocket |
| Styling | SCSS modules |
| i18n | `next-i18next` |

## Code highlights

- [Message list](src/components/pages/messages/list/list.tsx) — groups messages by day and sender and switches between text and order cards.
- [Broadcasting](src/services/broadcasting.ts) — WebSocket client: connection lifecycle, per-user channel subscription, incoming message dispatch and toast.
- [Messages state](src/store/pages/messages) — actions, reducer, sagas, selectors and state for loading, pagination and sending.
- [HTTP client](src/services/api.ts) — typed Axios wrapper with request/response interceptors and error propagation.