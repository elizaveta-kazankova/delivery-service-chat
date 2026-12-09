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