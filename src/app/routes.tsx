import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import { Applications, Dashboard, Logbook, NotFound, Opportunities, Placement, Reports, Settings } from "./screens";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "opportunities", Component: Opportunities },
      { path: "applications", Component: Applications },
      { path: "placement", Component: Placement },
      { path: "logbook", Component: Logbook },
      { path: "reports", Component: Reports },
      { path: "settings", Component: Settings },
      { path: "*", Component: NotFound },
    ],
  },
]);
