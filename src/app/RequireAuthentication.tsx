import { Link, Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthProvider";
import { dashboardPathForRole, canRoleAccessPath } from "./auth-routing";

export default function RequireAuthentication() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (!canRoleAccessPath(user.role, location.pathname)) {
    return (
      <main className="page-content">
        <section className="card" role="alert" aria-labelledby="access-denied-title">
          <h1 id="access-denied-title">Access denied</h1>
          <p>Your account does not have permission to open this workspace.</p>
          <Link className="button primary" to={dashboardPathForRole(user.role)}>
            Return to your workspace
          </Link>
        </section>
      </main>
    );
  }

  return <Outlet />;
}
