# Eventempire team ownership

| Member | Primary files under src | Deliverable and handoff |
|---|---|---|
| 1 · Authentication and navigation | components/auth, login, signup, layout, routes/, controllers/authController.js, services/authService.js and http.js | Test signup, login, logout, bearer headers and role-specific links. Agree on API error and role formats with everyone. |
| 2 · Event management | components/events and shared, controllers/useEventController.js, models/event.js and demo.js, services/eventService.js | Test creation, editing, deletion and date validation. Supply the selected event and stable event ID to members 3–5. |
| 3 · Planning and vendors | components/planner and vendors, models/catalog.js, services/plannerService.js and vendorService.js | Test price boundaries, assignment, vendor search and booking status. Share planner assignment rules with member 2 and cost fields with member 5. |
| 4 · Guests and invitations | components/guests, components/charts/GuestChart.jsx, controllers/guestController.js, services/guestService.js | Test duplicates, invitations, reminders and all RSVP states. Check the chart total against the guest list. |
| 5 · Dashboard and expenses | components/dashboard and budget, components/charts/BudgetCharts.jsx and Ring.jsx, controllers/budgetController.js, services/budgetService.js | Test both roles, empty budgets, expense removal and warnings at 85% and over 100%. Coordinate shared chart changes with member 4. |

## Working together

1. Agree on the event fields and example data before parallel development. Keep API URLs in services. Never store real credentials or guest data in Git.
2. Give each feature a branch such as feature/guest-rsvp. Each trainee should commit with their own account and push their branch at least once each working day. Run git push -u origin feature/guest-rsvp on the first push after configuring the shared remote.
3. Run npm ci after pulling dependency changes. Run npm run format, npm test and npm run build before opening a pull request. Include a screenshot for UI work and sample payloads for API changes.
4. Request one teammate's review. Coordinate edits to AppRoutes.jsx and Navbar.jsx with member 1, shared event state with member 2 and Ring.jsx with member 5.
5. Before merging, walk through one event together. Create it, select a planner, switch roles, book a vendor, record a cost, invite guests, change an RSVP and verify the customer dashboard. Check a narrow viewport and keyboard navigation.

