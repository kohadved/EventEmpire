const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
global.window = { API_BASE: "" };
const storage = new Map();
global.sessionStorage = {
  getItem: (k) => storage.get(k) ?? null,
  setItem: (k, v) => storage.set(k, v),
  removeItem: (k) => storage.delete(k),
};
global.location = { href: "http://localhost/", replace() {}, reload() {} };

const code = buildSync({
  stdin: {
    contents: `
import {AppRoutes} from './src/routes/AppRoutes'
import {sample} from './src/models/demo'
import {Editor} from './src/components/shared/Editor'
import * as events from './src/services/eventService'
import * as session from './src/services/session'
import {validateAuth} from './src/models/auth'
import {makeAuthController} from './src/controllers/authController'
export {AppRoutes,sample,Editor,events,session,validateAuth,makeAuthController}
`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  packages: "external",
  platform: "node",
  jsx: "automatic",
  write: false,
}).outputFiles[0].text;
const api = {};
new Function("module", "require", code)(api, require);
const { AppRoutes, sample, events, Editor } = api.exports;
const { createElement: h } = require("react");
const { MemoryRouter } = require("react-router-dom");
const { renderToStaticMarkup: render } = require("react-dom/server");
const controller = { event: sample[0], list: sample, role: "Customer" };
for (const [path, label] of Object.entries({
  "/": "55.6%",
  "/login": "Sign in",
  "/signup": "Sign up",
  "/events": "Team Retreat",
  "/planners": "Bliss Events",
  "/guests": "Accepted",
  "/budget": "Spending by category",
  "/vendors": "Vendor directory",
})) {
  controller.role = ["/login", "/signup"].includes(path)
    ? undefined
    : "Customer";
  controller.planner = path === "/vendors";
  const html = render(
    h(MemoryRouter, { initialEntries: [path] }, h(AppRoutes, { controller })),
  );
  assert(html.includes(label), path);
  console.log(path, "passed");
}
// Check both guest views and keep assigned planners visible after budget changes.
function renderPage(path, role, event) {
  const props = { role, planner: role === "Planner", event, list: [event] };
  return render(
    h(
      MemoryRouter,
      { initialEntries: [path] },
      h(AppRoutes, { controller: props }),
    ),
  );
}
const customerGuests = renderPage("/guests", "Customer", sample[0]);
assert(customerGuests.includes("bg-success-subtle"));
assert(!customerGuests.includes("Send reminders"));
assert(renderPage("/guests", "Planner", sample[0]).includes("Send reminders"));
const changedBudget = { ...sample[0], budget: 1 };
assert(
  renderPage("/planners", "Customer", changedBudget).includes(
    "Unassign planner",
  ),
);

for (const modal of [
  "Create event",
  "Edit event",
  "Delete event",
  "Invite guests",
  "Add expense",
]) {
  assert(
    render(h(Editor, { controller: { ...controller, modal } })).includes(modal),
  );
}
async function testRequests() {
  const { session, validateAuth, makeAuthController } = api.exports;
  assert.equal(session.readSession(), null);
  const restricted = render(
    h(
      MemoryRouter,
      { initialEntries: ["/budget"] },
      h(AppRoutes, { controller: {} }),
    ),
  );
  assert(!restricted.includes("Spending by category"));
  const user = {
    email: "alex@example.com",
    password: "sample123",
    confirmPassword: "sample123",
  };
  assert.deepEqual(validateAuth(user, true), {});
  assert(validateAuth({ ...user, email: "bad" }, false).email);
  assert(validateAuth({ ...user, password: "abc" }, false).password);
  assert(validateAuth({ ...user, password: "abcdefgh" }, true).password);
  assert(
    validateAuth({ ...user, confirmPassword: "different" }, true)
      .confirmPassword,
  );
  let path;
  const auth = makeAuthController(
    (fn) => fn(),
    () => {},
    () => {},
    (p) => (path = p),
  );
  await auth(user, true);
  assert.equal(path, "/login");
  assert.equal(session.readSession(), null);
  await auth(user, false);
  assert.equal(path, "/");
  assert.equal(session.readSession().role, "Customer");
  assert(!JSON.stringify([...storage]).includes(user.password));
  session.clearSession();
  assert.equal(session.readSession(), null);
  global.window.API_BASE = "https://api.example.test";
  const backend = {};
  new Function("module", "require", code)(backend, require);
  const { session: server, events } = backend.exports;
  const fakeJwt = (exp) =>
    "header." +
    Buffer.from(JSON.stringify({ exp })).toString("base64url") +
    ".signature";
  const token = fakeJwt(Math.floor(Date.now() / 1000) + 3600);
  assert.throws(() => server.startSession({ token: fakeJwt(1) }));
  assert.throws(() => server.startSession({ token: "broken" }));
  server.startSession({ token, role: "planner" });
  assert.equal(server.readSession().role, "Planner");
  const original = Date.now;
  Date.now = () => original() + 7200000;
  assert.equal(server.readSession(), null);
  Date.now = original;
  server.startSession({ token });
  server.clearSession();
  const liveAuth = backend.exports.makeAuthController(
    (fn) => fn(),
    () => {},
    () => {},
    (p) => (path = p),
  );
  global.fetch = async (url, options) => {
    assert(!options.headers.Authorization);
    assert.deepEqual(JSON.parse(options.body), {
      email: user.email,
      password: user.password,
    });
    return {
      ok: true,
      json: async () =>
        url.endsWith("/signup") ? {} : { token, role: "Customer" },
    };
  };
  await liveAuth(user, true);
  assert.equal(path, "/login");
  await liveAuth(user, false);
  assert.equal(server.readSession().token, token);
  const calls = [];
  global.fetch = async (url, opts) => {
    assert.equal(opts.headers.Authorization, "Bearer " + token);
    calls.push(opts.method + " " + url);
    return { ok: true, json: async () => ({}) };
  };
  await events.getEvents();
  await events.createEvent({});
  await events.updateEvent("1", {});
  await events.patchEvent("1", {});
  await events.deleteEvent("1");
  assert.deepEqual(calls, [
    "GET https://api.example.test/events",
    "POST https://api.example.test/events",
    "PUT https://api.example.test/events/1",
    "PATCH https://api.example.test/events/1",
    "DELETE https://api.example.test/events/1",
  ]);
  global.fetch = async () => ({
    ok: false,
    status: 401,
    json: async () => ({}),
  });
  await assert.rejects(events.getEvents());
  assert.equal(server.readSession(), null);
  console.log(
    "Forms, validation, demo flow, session expiry, 401 and HTTP methods passed",
  );
}
testRequests().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
