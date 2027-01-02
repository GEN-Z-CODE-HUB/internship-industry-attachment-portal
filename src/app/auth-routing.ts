import type { BackendRole } from "./auth-api";
import type { Role } from "./data";

const appRoles: Record<BackendRole, Role> = {
  student: "student",
  company_representative: "company",
  university_supervisor: "supervisor",
  university_administrator: "administrator",
};

const dashboardPaths: Record<BackendRole, string> = {
  student: "/dashboard",
  company_representative: "/company/dashboard",
  university_supervisor: "/supervisor/dashboard",
  university_administrator: "/admin/dashboard",
};

export function appRoleForBackendRole(role: BackendRole): Role {
  return appRoles[role];
}

export function dashboardPathForRole(role: BackendRole): string {
  return dashboardPaths[role];
}

function matchesPath(pathname: string, basePath: string): boolean {
  return pathname === basePath || pathname.startsWith(`${basePath}/`);
}

export function canRoleAccessPath(
  role: BackendRole,
  pathname: string,
): boolean {
  if (matchesPath(pathname, "/company")) {
    return role === "company_representative";
  }
  if (matchesPath(pathname, "/supervisor")) {
    return role === "university_supervisor";
  }
  if (matchesPath(pathname, "/admin")) {
    return role === "university_administrator";
  }
  if (pathname === "/create-posting") {
    return role === "company_representative";
  }

  const studentPaths = [
    "/dashboard",
    "/opportunities",
    "/applications",
    "/interviews",
    "/placement",
    "/logbook",
    "/notifications",
    "/settings",
  ];

  return !studentPaths.some((path) => matchesPath(pathname, path)) ||
    role === "student";
}
