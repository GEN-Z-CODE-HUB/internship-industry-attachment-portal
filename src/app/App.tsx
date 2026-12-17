import { RouterProvider } from "react-router";
import { DemoStateProvider } from "./DemoState";
import { router } from "./routes";

export default function App() {
  return <DemoStateProvider><RouterProvider router={router} /></DemoStateProvider>;
}
