import { Dashboard } from "../components/dashboard/Dashboard";
import { Routes, Route, Navigate, useOutletContext } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { Login } from "../components/login/Login";
import { Signup } from "../components/signup/Signup";
import { Planners } from "../components/planner/Planners";
import { Vendors } from "../components/vendors/Vendors";
import { Guests } from "../components/guests/Guests";
import { Budget } from "../components/budget/Budget";
import { EventList } from "../components/events/EventList";
function Screen({ component: Page, ...props }) {
  const context = useOutletContext();
  return <Page {...context} {...props} />;
}
export function AppRoutes({ controller }) {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          controller.role ? (
            <Navigate to="/" replace />
          ) : (
            <Login controller={controller} />
          )
        }
      />
      <Route
        path="/signup"
        element={
          controller.role ? (
            <Navigate to="/" replace />
          ) : (
            <Signup controller={controller} />
          )
        }
      />
      <Route
        path="/"
        element={
          controller.role ? (
            <Layout controller={controller} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route index element={<Screen component={Dashboard} />} />
        <Route path="events" element={<Screen component={EventList} />} />
        <Route path="guests" element={<Screen component={Guests} />} />
        <Route path="budget" element={<Screen component={Budget} />} />
        {controller.planner ? (
          <Route path="vendors" element={<Screen component={Vendors} />} />
        ) : (
          <Route path="planners" element={<Screen component={Planners} />} />
        )}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
