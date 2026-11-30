import { useEffect, useRef, useState } from "react";
import {
  Bell,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Library,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  RotateCcw,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router";
import type { Role } from "./data";
import { roleLabels } from "./data";
import { useDemoState } from "./DemoState";

const roleNav = {
  student: [
    ["Overview", "/dashboard", LayoutDashboard],
    ["Find opportunities", "/opportunities", Search],
    ["My applications", "/applications", FileText],
    ["Interviews", "/interviews", CalendarDays],
    ["My placement", "/placement", BriefcaseBusiness],
    ["Digital logbook", "/logbook", BookOpenText],
    ["Notifications", "/notifications", Bell],
  ],
  company: [
    ["Dashboard", "/company/dashboard", LayoutDashboard],
    ["My Internship Postings", "/company/postings", BriefcaseBusiness],
    ["Create Posting", "/company/postings/new", PlusCircle],
    ["Applications", "/company/applications", FileText],
    ["Interviews", "/company/interviews", CalendarDays],
    ["Formal Placements", "/company/placements", BriefcaseBusiness],
    ["Company Profile", "/company/profile", Building2],
    ["Notifications", "/company/notifications", Bell],
  ],
  supervisor: [
    ["Dashboard", "/supervisor/dashboard", LayoutDashboard],
    ["Company Registrations", "/supervisor/companies", Building2],
    ["Students & Placements", "/supervisor/placements", Users],
    ["Reports", "/supervisor/reports", FileText],
  ],
  administrator: [
    ["Dashboard", "/admin/dashboard", LayoutDashboard],
    ["Submitted Reports", "/admin/reports", Library],
  ],
} as const;

const pageTitles: Record<string, string> = {
  "/dashboard": "Overview",
  "/company/dashboard": "Dashboard",
  "/supervisor/dashboard": "Overview",
  "/admin/dashboard": "Overview",
  "/company/postings": "My internship postings",
  "/company/postings/new": "Create internship posting",
  "/company/applications": "Applications",
  "/company/interviews": "Interviews",
  "/company/placements": "Formal placements",
  "/company/profile": "Company profile",
  "/company/notifications": "Notifications",
  "/opportunities": "Internship opportunities",
  "/create-posting": "Create internship posting",
  "/applications": "Applications",
  "/placement": "Placements",
  "/logbook": "Digital logbook",
  "/reports": "Programme reports",
  "/notifications": "Notifications",
  "/interviews": "Interviews",
  "/supervisor/companies": "Company registrations",
  "/supervisor/placements": "Students & placements",
  "/supervisor/reports": "Reports management",
  "/admin/reports": "Submitted reports",
};

export type OutletContext = {
  role: Role;
};

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { resetDemo } = useDemoState();
  const [role, setRole] = useState<Role>(() => {
    if (location.pathname.startsWith("/company/")) return "company";
    if (location.pathname.startsWith("/supervisor/")) return "supervisor";
    if (location.pathname.startsWith("/admin/")) return "administrator";
    return "student";
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMobileOpen(false), [location.pathname]);
  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="app-shell">
      {mobileOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={22} /></div>
          <div><strong>UGIA</strong><span>Internship portal</span></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
        <div className="role-label">{role === "company" ? "COMPANY ACCOUNT" : "WORKSPACE"}</div>
        <nav className="main-nav" aria-label="Primary navigation">
          {roleNav[role].map(([label, path, Icon]) => (
            <NavLink key={label} to={path} end={path.endsWith("/dashboard") || path === "/dashboard"} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              <Icon size={19} strokeWidth={1.9} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          {role === "student" && <NavLink to="/settings" className="nav-item"><Settings size={19} /><span>Settings</span></NavLink>}
          <NavLink to="/" className="nav-item logout"><LogOut size={19} /><span>Sign out</span></NavLink>
          <div className="help-card">
            <CalendarDays size={20} />
            <div><strong>{role === "company" ? "2026 recruitment cycle" : "Attachment period"}</strong><span>{role === "company" ? "5 active internship postings" : "03 Jun – 30 Aug 2026"}</span></div>
          </div>
        </div>
      </aside>

      <div className="content-shell">
        <header className="topbar">
          <div className="topbar-title">
            <button className="menu-button" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
            <div><span>{role === "company" ? "mPharma Ghana · Recruitment" : role === "supervisor" ? "Academic Supervision Workspace" : role === "administrator" ? "Department Administration" : "DCIT Internship Programme"}</span><h1>{pageTitles[location.pathname] || "Workspace"}</h1></div>
          </div>
          <div className="topbar-actions">
            <label className="top-search">
              <Search size={17} /><input aria-label="Search portal" placeholder="Search portal..." />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification" aria-label="Notifications" onClick={() => navigate(role === "company" ? "/company/notifications" : role === "student" ? "/notifications" : role === "administrator" ? "/admin/reports" : "/supervisor/dashboard")}><Bell size={19} /><i /></button>
            <div className="profile-wrap" ref={profileRef}>
              <button className="profile-button" onClick={() => setProfileOpen((value) => !value)} aria-expanded={profileOpen}>
                <span className="avatar">{role === "student" ? "AM" : role === "company" ? "YA" : role === "supervisor" ? "DO" : "EA"}</span>
                <span className="profile-copy"><strong>{role === "student" ? "Ama Mensah" : role === "company" ? "Yaw Antwi" : role === "supervisor" ? "Dr. E. Owusu" : "Esi Addo"}</strong><small>{roleLabels[role]}</small></span>
                <ChevronDown size={16} />
              </button>
              {profileOpen && (
                <div className="profile-menu">
                  <span className="menu-heading">Demo role switcher</span>
                  {(Object.keys(roleLabels) as Role[]).map((item) => (
                    <button key={item} className={role === item ? "selected" : ""} onClick={() => {
                      setRole(item);
                      setProfileOpen(false);
                      navigate(item === "student" ? "/dashboard" : item === "company" ? "/company/dashboard" : item === "supervisor" ? "/supervisor/dashboard" : "/admin/dashboard");
                    }}>
                      <span>{roleLabels[item]}</span>{role === item && <i />}
                    </button>
                  ))}
                  <button className="reset-demo-button" onClick={() => { resetDemo(); setProfileOpen(false); navigate("/dashboard"); }}>
                    <span><RotateCcw size={14}/> Reset demo data</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="page-content"><Outlet context={{ role } satisfies OutletContext} /></main>
      </div>
    </div>
  );
}
