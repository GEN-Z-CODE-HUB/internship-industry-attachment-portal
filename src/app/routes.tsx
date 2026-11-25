import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import SignIn from "./SignIn";
import { Applications, CreatePosting, Dashboard, Logbook, NotificationsPage, NotFound, Opportunities, Placement, Reports, Settings } from "./screens";

export const router = createBrowserRouter([
  { path: "/", Component: SignIn },
  {
    Component: Layout,
    children: [
      { path: "dashboard", Component: Dashboard },
      { path: "company/dashboard", Component: Dashboard },
      { path: "supervisor/dashboard", Component: Dashboard },
      { path: "admin/dashboard", Component: Dashboard },
      { path: "company/postings", Component: Opportunities },
      { path: "company/postings/new", Component: CreatePosting },
      { path: "company/applications", Component: Applications },
      { path: "company/profile", Component: Settings },
      { path: "company/notifications", Component: NotificationsPage },
      { path: "opportunities", Component: Opportunities },
      { path: "create-posting", Component: CreatePosting },
      { path: "applications", Component: Applications },
      { path: "placement", Component: Placement },
      { path: "logbook", Component: Logbook },
      { path: "reports", Component: Reports },
      { path: "notifications", Component: NotificationsPage },
      { path: "settings", Component: Settings },
      { path: "*", Component: NotFound },
    ],
  },
]);
