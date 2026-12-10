# Delivery Service — Chat

An admin-side chat screen for a delivery service. It shows a single conversation between a supplier and a customer, mixes plain text messages with structured order cards, and lets the supplier reply from the same screen.

This is a focused example repository: it contains the chat screen and the infrastructure it needs, not a complete admin application.

## Features

- Single conversation view with sender roles, day separators and timestamps.
- Two message kinds: plain text and an order card (customer, schedule, location, products, total).
- Message composer with submitting state and an error toast.
- Infinite scroll over the message history.
- Realtime updates over WebSocket: incoming messages are prepended and announced with a toast.
- Conversation header with the customer name and back navigation.
- English localization through `next-i18next`, one namespace per component.
- Server-side data loading with Redux state hydration.

## Code highlights

- [Message list](src/components/pages/messages/list/list.tsx) — React component that groups messages by day and sender and switches between text and order cards.
- [Broadcasting](src/services/broadcasting.ts) — WebSocket client: connection lifecycle, per-user channel subscription, incoming message dispatch and toast.
- [Messages state](src/store/pages/messages) — Redux logic for the conversation: actions, reducer, sagas, selectors and state, including pagination and sending.
- [HTTP client](src/services/api.ts) — typed axios wrapper with request/response interceptors and error propagation.

## Stack

- Next.js 12 (pages router), React 17, TypeScript
- Redux with `deox`, `redux-saga` and `next-redux-wrapper`
- SCSS modules
- Axios services and `class-transformer` DTOs
- WebSocket Channels
- `next-i18next`