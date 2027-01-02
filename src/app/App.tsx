import { RouterProvider } from "react-router";
import { AuthProvider } from "./AuthProvider";
import { DemoStateProvider } from "./DemoState";
import { router } from "./routes";

export default function App() {
  return (
    <AuthProvider>
      <DemoStateProvider>
        <RouterProvider router={router} />
      </DemoStateProvider>
    </AuthProvider>
  );
}
