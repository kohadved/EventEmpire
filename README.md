# EventEmpire

EventEmpire is a React-based event planning and management frontend. It brings event operations, planner and vendor discovery, guest RSVP management, and budget tracking together in one dashboard.

## Features

- Create, edit, and delete events.
- Browse planners and vendors and manage assignments and bookings.
- Manage invitations and RSVP statuses.
- Track expenses, visualize spending, and receive budget warnings.
- Explore customer and planner roles with a standalone demo, or connect to a compatible backend.

## Tech stack

React, React Router, Bootstrap, Bootstrap Icons, Webpack, esbuild, and JavaScript.

## Getting started

Prerequisite: Node.js 22.12+ and npm.

```sh
npm ci
npm start
```

Open http://127.0.0.1:3000. To create a production build, run `npm run build`; the output is generated in `dist/`. Run `npm test` for the included smoke tests.

> This repository contains the frontend, including illustrative demo data and optional API integration. Demo authentication is not production authentication. A backend is required for live authentication, persistence and other server-side operations.

See [TEAM.md](TEAM.md) for the five-person work plan. Run npm test for route, form and mocked HTTP checks.

## Where to start reading the code

1. Open src/index.jsx and App.jsx to see where the router and shared controller start.
2. Follow the Events link from components/layout/Navbar.jsx to routes/AppRoutes.jsx. Layout.jsx keeps the navbar visible while React Router changes the page.
3. In components/events/EventList.jsx, Edit selects a record and opens components/shared/Editor.jsx. EventForm.jsx supplies the event fields.
4. In controllers/useEventController.js, save validates the input. saveDemo updates localStorage. saveToServer calls the matching service and reloads the events.
5. For a chart example, follow components/guests/Guests.jsx to components/charts/GuestChart.jsx and Ring.jsx. The filter affects the list only, so the chart always shows the whole event.

## Try the demo

New visitors start at sign-in. Select Create account, enter a sample email and matching passwords with at least eight characters including a number and a letter, then sign in. Demo mode validates format only and accepts any valid-looking credentials. Skip to demo starts the same one-hour tab session. Sign out clears it. All demo visitors share the browser’s sample events.

Create an event, choose a planner in Planners and change the demo role to Planner. The planner sees all assigned sample events. Choose an event from the banner. Add costs in Budget and manage invitations and responses in Guests. Return to Customer to see the updated totals. Use Events to edit or delete. The warning starts at 85%. Amounts use whole Indian rupees.

Demo data lives in localStorage on this browser. Use fictional guest details. Planner ratings, reviews, vendor availability and example.com addresses are illustrative. Paid is a manual status. No payment, email or reminder is transmitted in demo mode.

## Structure and integration

- src/models holds event models, sample data and catalogs. src/services contains the shared HTTP client and feature APIs. updateEvent uses PUT. patchEvent is optional and needs backend PATCH support.
- src/controllers/useEventController.js owns state and actions.
- src/components contains the React views. src/routes/AppRoutes.jsx uses React Router with hash URLs so the built demo works from disk. Login and signup are available at #/login and #/signup. The UI uses Bootstrap classes and Bootstrap Icons. The charts use inline SVG with Bootstrap colors.

Set window.API_BASE in index.html to the API origin without a trailing slash and rebuild to enable live mode. POST /auth/signup and /auth/login receive email and password. Login must return a signed JWT in token with a numeric exp claim in seconds and role (Customer or Planner). The tab session survives reloads. Expiry or a protected HTTP 401 returns to login. The server must verify signatures, expiry and permissions. Demo bypass is disabled with API_BASE configured. The client uses a sessionStorage JWT with Authorization Bearer. Provision planner accounts on the server.

POST /events, PUT and DELETE /events/:id use the supplied routes. Include budget in event bodies. POST /events/:id/invite sends guests and message. GET /events/:id/guests expects guests as email strings or objects with email and status (Accepted, Pending or Declined). POST /events/:id/reminders requests delivery.

Additional contracts needed from the backend
- GET /events returns {events: [...]} scoped to the authenticated account. Each event has id or _id, name, date, time, location, type, budget, planner, expenses and vendors. See sample for nested shapes.
- PUT /events/:id/planner, /expenses, /vendors and /guests under the same event path receive an object keyed by the last path segment containing the new planner name or replacement list.
- Catalogs remain static. Server-side ownership, role enforcement, validation, mail delivery, payment processing, two-factor authentication and encryption are outside this frontend. Refresh to see changes from another session.

Generated build output, dependency folders, local secrets, and duplicate archives are excluded from version control.
