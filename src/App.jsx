import useEventController from "./controllers/useEventController";
import { AppRoutes } from "./routes/AppRoutes";
export default function App() {
  const controller = useEventController();
  const notices = (
    <div aria-live="polite">
      {controller.error && !controller.modal && (
        <div className="alert alert-danger">{controller.error}</div>
      )}
      {controller.message && (
        <div className="alert alert-success">{controller.message}</div>
      )}
    </div>
  );

  return (
    <>
      <div className="position-fixed top-0 start-50 translate-middle-x z-3">
        {notices}
      </div>
      <AppRoutes controller={controller} />
    </>
  );
}
