import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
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
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router";
import type { Role } from "./data";
import { roleLabels } from "./data";
import { useDialogAccessibility } from "./useDialogAccessibility";

type AccessibilityPreferences = {
  largerText: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
};

const defaultPreferences: AccessibilityPreferences = {
  largerText: false,
  highContrast: false,
  reducedMotion: false,
};

function loadAccessibilityPreferences(): AccessibilityPreferences {
  try {
    return { ...defaultPreferences, ...JSON.parse(localStorage.getItem("ugia-accessibility") || "{}") };
  } catch {
    return defaultPreferences;
  }
}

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
  const role: Role = (() => {
    if (location.pathname.startsWith("/company/")) return "company";
    if (location.pathname.startsWith("/supervisor/")) return "supervisor";
    if (location.pathname.startsWith("/admin/")) return "administrator";
    return "student";
  })();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const [preferences, setPreferences] = useState(loadAccessibilityPreferences);
  const profileRef = useRef<HTMLDivElement>(null);
  const accessibilityRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const accessibilityButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useDialogAccessibility<HTMLElement>(mobileOpen, () => setMobileOpen(false));

  useEffect(() => setMobileOpen(false), [location.pathname]);
  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) setProfileOpen(false);
      if (!accessibilityRef.current?.contains(event.target as Node)) setAccessibilityOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.textSize = preferences.largerText ? "large" : "default";
    root.dataset.contrast = preferences.highContrast ? "high" : "default";
    root.dataset.motion = preferences.reducedMotion ? "reduce" : "default";
    localStorage.setItem("ugia-accessibility", JSON.stringify(preferences));
  }, [preferences]);
  useEffect(() => {
    const closeMenus = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (profileOpen) {
        setProfileOpen(false);
        profileButtonRef.current?.focus();
      }
      if (accessibilityOpen) {
        setAccessibilityOpen(false);
        accessibilityButtonRef.current?.focus();
      }
      if (mobileOpen) setMobileOpen(false);
    };
    document.addEventListener("keydown", closeMenus);
    return () => document.removeEventListener("keydown", closeMenus);
  }, [accessibilityOpen, mobileOpen, profileOpen]);

  const togglePreference = (key: keyof AccessibilityPreferences) => {
    setPreferences((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <div className="app-shell">
      {mobileOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside ref={sidebarRef} className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`} role={mobileOpen ? "dialog" : undefined} aria-modal={mobileOpen || undefined} aria-label={mobileOpen ? "Primary navigation" : undefined} tabIndex={mobileOpen ? -1 : undefined}>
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
            <div className="accessibility-wrap" ref={accessibilityRef}>
              <button ref={accessibilityButtonRef} className="icon-button" aria-label="Accessibility preferences" aria-expanded={accessibilityOpen} aria-controls="accessibility-menu" onClick={() => setAccessibilityOpen((value) => !value)}><Accessibility size={19} /></button>
              {accessibilityOpen && (
                <div className="accessibility-menu" id="accessibility-menu" role="group" aria-label="Accessibility preferences">
                  <strong>Accessibility preferences</strong>
                  <button role="switch" aria-checked={preferences.largerText} onClick={() => togglePreference("largerText")}><span>Increase text size</span><i aria-hidden="true" /></button>
                  <button role="switch" aria-checked={preferences.highContrast} onClick={() => togglePreference("highContrast")}><span>Increase contrast</span><i aria-hidden="true" /></button>
                  <button role="switch" aria-checked={preferences.reducedMotion} onClick={() => togglePreference("reducedMotion")}><span>Reduce motion</span><i aria-hidden="true" /></button>
                  <button className="reset-preferences" onClick={() => setPreferences(defaultPreferences)}>Restore defaults</button>
                </div>
              )}
            </div>
            <div className="profile-wrap" ref={profileRef}>
              <button ref={profileButtonRef} className="profile-button" onClick={() => setProfileOpen((value) => !value)} aria-expanded={profileOpen} aria-haspopup="menu" aria-controls="profile-menu">
                <span className="avatar">{role === "student" ? "AM" : role === "company" ? "YA" : role === "supervisor" ? "DO" : "EA"}</span>
                <span className="profile-copy"><strong>{role === "student" ? "Ama Mensah" : role === "company" ? "Yaw Antwi" : role === "supervisor" ? "Dr. E. Owusu" : "Esi Addo"}</strong><small>{roleLabels[role]}</small></span>
                <ChevronDown size={16} />
              </button>
              {profileOpen && (
                <div className="profile-menu" id="profile-menu" role="menu">
                  <span className="menu-heading" role="presentation">{roleLabels[role]}</span>
                  {(role === "student" || role === "company") && <button role="menuitem" onClick={() => { setProfileOpen(false); navigate(role === "company" ? "/company/profile" : "/settings"); }}><span>Account profile</span></button>}
                  <button role="menuitem" onClick={() => { setProfileOpen(false); navigate("/"); }}><span>Sign out</span></button>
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
