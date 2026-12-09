import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock3,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Filter,
  GraduationCap,
  ListFilter,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  TrendingUp,
  Upload,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Link, useOutletContext } from "react-router";
import type { OutletContext } from "./Layout";
import { opportunities } from "./data";
import { useDemoState } from "./DemoState";
import { useDialogAccessibility } from "./useDialogAccessibility";

function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function MetricCard({ icon: Icon, label, value, note, tone = "navy" }: { icon: React.ElementType; label: string; value: string; note: string; tone?: string }) {
  return (
    <article className="metric-card">
      <div className={`metric-icon tone-${tone}`}><Icon size={20} /></div>
      <div className="metric-meta"><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
    </article>
  );
}

function SectionHeader({ title, eyebrow, action }: { title: string; eyebrow?: string; action?: React.ReactNode }) {
  return <div className="section-header"><div>{eyebrow && <span>{eyebrow}</span>}<h2>{title}</h2></div>{action}</div>;
}

export function Dashboard() {
  const { role } = useOutletContext<OutletContext>();
  const { applications: demoApplications, placements } = useDemoState();
  if (role === "company") return <CompanyDashboard />;
  const studentApplications = demoApplications.filter((item) => item.student === "Ama Mensah");
  const pending = studentApplications.filter((item) => item.status === "Submitted" || item.status === "Under Review").length;
  const accepted = studentApplications.filter((item) => item.status === "Accepted").length;
  const rejected = studentApplications.filter((item) => item.status === "Rejected").length;
  const currentPlacement = placements.find((item) => item.student === "Ama Mensah");

  return (
    <div className="page-stack">
      <section className="welcome-row">
        <div><span className="eyebrow">WEDNESDAY, 10 JUNE</span><h2>Good morning, Ama.</h2><p>Keep your internship journey moving. You have two actions due this week.</p></div>
        <Link to="/opportunities" className="button primary"><Search size={17} /> Find an internship</Link>
      </section>
      <section className="metrics-grid four">
        <MetricCard icon={FileText} label="Total Applications" value={String(studentApplications.length)} note="Across all opportunities" />
        <MetricCard icon={Clock3} label="Pending Applications" value={String(pending)} note="Submitted or under review" tone="amber" />
        <MetricCard icon={CheckCircle2} label="Accepted Applications" value={String(accepted)} note="Interview may be required" tone="green" />
        <MetricCard icon={CircleAlert} label="Rejected Applications" value={String(rejected)} note="Completed decisions" tone="blue" />
      </section>
      <section className={`student-placement-summary ${currentPlacement ? "confirmed" : ""}`}>
        <span><BriefcaseBusiness size={19}/></span>
        <div><strong>{currentPlacement ? "Formal placement confirmed" : "No formal placement yet"}</strong><p>{currentPlacement ? `${currentPlacement.position} · ${currentPlacement.company} · ${currentPlacement.startDate}–${currentPlacement.endDate}` : "Application acceptance is not a placement. Confirmed details will appear after a company explicitly creates one."}</p></div>
        <Link className="button secondary" to="/placement">View placement</Link>
      </section>

      <section className="dashboard-grid">
        <div className="card activity-card">
          <SectionHeader title="Application progress" eyebrow="YOUR JOURNEY" action={<Link to="/applications">View all <ArrowRight size={15} /></Link>} />
          <div className="journey">
            {[
              ["Application submitted", "MTN Ghana · Technology Intern", "02 Jun", true],
              ["Application shortlisted", "Hubtel · Product Design Intern", "06 Jun", true],
              ["Interview scheduled", "Stanbic Bank · Data & Insights", "12 Jun", false],
            ].map(([title, sub, date, done], index) => (
                <div className="journey-item" key={String(title)}>
                <div className={`journey-dot ${done ? "done" : ""}`}>{done ? <Check size={13} /> : index + 1}</div>
                <div><strong>{title}</strong><span>{sub}</span></div><time>{date}</time>
              </div>
            ))}
          </div>
          <div className="interview-callout">
            <div className="calendar-tile"><span>JUN</span><strong>12</strong></div>
            <div><span>UPCOMING INTERVIEW</span><strong>Stanbic Bank Ghana</strong><small>10:30 AM · Microsoft Teams</small></div>
            <Link to="/interviews" className="button secondary">View details</Link>
          </div>
        </div>
        <aside className="card actions-card">
          <SectionHeader title="Action centre" eyebrow="NEEDS ATTENTION" />
          <div className="action-list">
            <div><span className="action-icon amber"><Upload size={18} /></span><div><strong>Upload your transcript</strong><small>Required for 2 applications</small></div><ChevronRight size={17} /></div>
            <div><span className="action-icon blue"><CalendarDays size={18} /></span><div><strong>Prepare for interview</strong><small>Scheduled for Friday</small></div><ChevronRight size={17} /></div>
            <div><span className="action-icon green"><FileText size={18} /></span><div><strong>Complete your profile</strong><small>Add skills and interests</small></div><ChevronRight size={17} /></div>
          </div>
          <div className="profile-progress"><div><span>Profile completion</span><strong>82%</strong></div><div className="progress" role="progressbar" aria-label="Profile completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={82}><i style={{ width: "82%" }} /></div><small>Complete profiles are 3× more likely to be reviewed.</small></div>
        </aside>
      </section>

      <section className="card recommendations">
        <SectionHeader title="Recommended for you" eyebrow="BASED ON YOUR PROFILE" action={<Link to="/opportunities">Browse all opportunities <ArrowRight size={15} /></Link>} />
        <div className="opportunity-row">
          {opportunities.slice(0, 3).map((item) => <OpportunityMini key={item.id} item={item} />)}
        </div>
      </section>
    </div>
  );
}

function CompanyDashboard() {
  const postingRows = [
    { position: "Software Engineering Intern", applications: 42, deadline: "18 Jun 2026", status: "Active", tone: "green" },
    { position: "Product Design Intern", applications: 31, deadline: "22 Jun 2026", status: "Active", tone: "green" },
    { position: "Data Analytics Intern", applications: 28, deadline: "30 Jun 2026", status: "Active", tone: "green" },
    { position: "Quality Assurance Intern", applications: 19, deadline: "12 Jun 2026", status: "Closing soon", tone: "amber" },
  ];
  const activities = [
    { initials: "AK", name: "Abena Kusi", action: "applied for Software Engineering Intern", time: "18 minutes ago", color: "blue" },
    { initials: "KF", name: "Kojo Frimpong", action: "submitted an updated CV", time: "1 hour ago", color: "green" },
    { initials: "MT", name: "Mawuli Tetteh", action: "accepted an interview invitation", time: "3 hours ago", color: "violet" },
    { initials: "EN", name: "Esi Nyarko", action: "applied for Product Design Intern", time: "Yesterday", color: "amber" },
  ];
  const notices = [
    { icon: Clock3, title: "Posting closes in 2 days", copy: "Quality Assurance Intern", time: "Today" },
    { icon: UserCheck, title: "Interview confirmed", copy: "Mawuli Tetteh · 14 Jun", time: "2h" },
    { icon: MessageSquare, title: "New message received", copy: "From the Department Coordinator", time: "5h" },
  ];
  return (
    <div className="page-stack company-dashboard">
      <section className="company-welcome">
        <div>
          <span className="eyebrow">WEDNESDAY, 10 JUNE</span>
          <h2>Good morning, mPharma Ghana.</h2>
          <p>Here’s an overview of your internship recruitment activity.</p>
        </div>
        <Link to="/company/postings/new" className="button primary company-create-button"><Plus size={17} /> Create Internship Posting</Link>
      </section>

      <section className="metrics-grid four company-metrics">
        <MetricCard icon={BriefcaseBusiness} label="Active Internship Postings" value="5" note="1 closing this week" />
        <MetricCard icon={FileText} label="Total Applications" value="128" note="+18 in the last 7 days" tone="blue" />
        <MetricCard icon={Clock3} label="Applications Under Review" value="34" note="12 need a decision" tone="amber" />
        <MetricCard icon={UserCheck} label="Students Accepted" value="12" note="Across 4 internship roles" tone="green" />
      </section>

      <section className="company-activity-grid">
        <div className="card company-activity-card">
          <SectionHeader title="Recent application activity" eyebrow="LATEST UPDATES" action={<Link to="/company/applications">View applications <ArrowRight size={15} /></Link>} />
          <div className="company-activity-list">
            {activities.map((activity) => (
              <article key={`${activity.name}-${activity.action}`}>
                <span className={`company-applicant-avatar ${activity.color}`}>{activity.initials}</span>
                <div><p><strong>{activity.name}</strong> {activity.action}</p><time>{activity.time}</time></div>
                <button aria-label={`View activity from ${activity.name}`}><ArrowUpRight size={17} /></button>
              </article>
            ))}
          </div>
        </div>

        <aside className="card company-notifications-card">
          <SectionHeader title="Recent notifications" eyebrow="STAY UPDATED" action={<Link to="/company/notifications">View all</Link>} />
          <div className="company-notification-list">
            {notices.map(({ icon: Icon, title, copy, time }) => (
              <article key={title}>
                <span><Icon size={17} /></span>
                <div><strong>{title}</strong><p>{copy}</p></div>
                <time>{time}</time>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section className="card company-postings-card">
        <SectionHeader title="Active internship postings" eyebrow="RECRUITMENT PIPELINE" action={<Link to="/company/postings">Manage all postings <ArrowRight size={15} /></Link>} />
        <div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table">
          <table className="company-postings-table">
            <caption className="sr-only">Active internship postings and application totals</caption>
            <thead><tr><th scope="col">Position</th><th scope="col">Applications received</th><th scope="col">Application deadline</th><th scope="col">Posting status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {postingRows.map((posting) => (
                <tr key={posting.position}>
                  <td><span className="posting-position"><i><BriefcaseBusiness size={15} /></i><strong>{posting.position}</strong></span></td>
                  <td><span className="application-count"><strong>{posting.applications}</strong> applications</span></td>
                  <td>{posting.deadline}</td>
                  <td><Badge tone={posting.tone}>{posting.status}</Badge></td>
                  <td><button className="more-button" aria-label={`More options for ${posting.position}`}><MoreHorizontal size={19} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="company-table-footer"><span>Showing 4 of 5 active postings</span><Link to="/company/postings">View all postings <ArrowRight size={14} /></Link></div>
      </section>
    </div>
  );
}

function OpportunityMini({ item }: { item: typeof opportunities[number] }) {
  return <article className="opportunity-mini"><div className="company-logo" style={{ background: item.color }}>{item.initials}</div><div><span>{item.company}</span><h3>{item.title}</h3><p><MapPin size={14} />{item.location} · {item.mode}</p><div>{item.tags.slice(0,2).map((tag)=><Badge key={tag}>{tag}</Badge>)}</div></div><button aria-label={`Save ${item.title}`}><Star size={18} /></button></article>;
}

export function Opportunities() {
  const { role } = useOutletContext<OutletContext>();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("All work modes");
  const [category, setCategory] = useState("All categories");
  const [location, setLocation] = useState("All locations");
  const [deadline, setDeadline] = useState("Any deadline");
  const filtered = useMemo(() => opportunities.filter((item) => {
    const searchable = `${item.title} ${item.company} ${item.tags.join(" ")}`.toLowerCase();
    const categoryMatch = category === "All categories"
      || (category === "Software & IT" && item.tags.some((tag) => ["React", "TypeScript", "JavaScript", "CSS", "Git", "Linux", "Networking", "Security"].includes(tag)))
      || (category === "Design" && item.tags.includes("Figma"))
      || (category === "Data & Analytics" && item.tags.some((tag) => ["Python", "Power BI", "SQL"].includes(tag)));
    const locationMatch = location === "All locations" || item.location.includes(location);
    const deadlineMatch = deadline === "Any deadline" || (deadline === "Closing this month" && item.deadline.includes("Jun")) || (deadline === "Closing in July" && item.deadline.includes("Jul"));
    return searchable.includes(query.toLowerCase()) && (mode === "All work modes" || item.mode === mode) && categoryMatch && locationMatch && deadlineMatch;
  }), [query, mode, category, location, deadline]);
  return (
    <div className="page-stack">
      <section className="page-intro"><div><h2>{role === "company" ? "Manage opportunities" : role === "administrator" ? "Partner companies & opportunities" : "Discover your next opportunity"}</h2><p>{role === "company" ? "Create, publish and monitor your open internship roles." : "Explore verified internships from organisations across Ghana."}</p></div>{role === "company" && <button className="button primary"><Plus size={17}/> New opportunity</button>}</section>
      <div className="filter-bar">
        <label className="search-field"><Search size={18}/><input aria-label="Search roles, companies or skills" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search roles, companies or skills..." /></label>
        <select value={category} onChange={(e)=>setCategory(e.target.value)} aria-label="Category"><option>All categories</option><option>Software & IT</option><option>Design</option><option>Data & Analytics</option></select>
        <select value={location} onChange={(e)=>setLocation(e.target.value)} aria-label="Location"><option>All locations</option><option>Accra</option><option>Takoradi</option></select>
        <select value={mode} onChange={(e)=>setMode(e.target.value)} aria-label="Work mode"><option>All work modes</option><option>On-site</option><option>Hybrid</option><option>Remote</option></select>
        <select value={deadline} onChange={(e)=>setDeadline(e.target.value)} aria-label="Application deadline"><option>Any deadline</option><option>Closing this month</option><option>Closing in July</option></select>
      </div>
      <div className="results-line"><span><strong>{filtered.length}</strong> opportunities found</span><button>Most relevant <ChevronDown size={15}/></button></div>
      <section className="opportunity-list">
        {filtered.map((item) => (
          <article className="card opportunity-card" key={item.id}>
            <div className="company-logo large" style={{background:item.color}}>{item.initials}</div>
            <div className="opportunity-main"><div className="opportunity-heading"><div><span>{item.company}{item.featured && <Badge tone="blue">Verified</Badge>}</span><h3>{item.title}</h3></div><button className="save-button" aria-label={`Save ${item.title}`}><Star size={19}/></button></div><p className="opportunity-meta"><span><MapPin size={15}/>{item.location}</span><span><BriefcaseBusiness size={15}/>{item.mode}</span><span><Clock3 size={15}/>{item.duration}</span></p><div className="tag-row">{item.tags.map((tag)=><Badge key={tag}>{tag}</Badge>)}</div></div>
            <div className="opportunity-side"><span>Applications close</span><strong>{item.deadline}</strong><small>{item.applicants} applicants</small><Link to={role === "company" ? `/opportunities/${item.id}` : `/opportunities/${item.id}`} className="button primary">{role === "company" ? "View posting" : "View opportunity"} <ArrowRight size={16}/></Link></div>
          </article>
        ))}
        {!filtered.length && <div className="empty-state"><Search size={28}/><h3>No opportunities match those filters</h3><p>Try a broader keyword or reset the discovery filters.</p><button className="button secondary" onClick={()=>{setQuery("");setMode("All work modes");setCategory("All categories");setLocation("All locations");setDeadline("Any deadline")}}>Clear filters</button></div>}
      </section>
    </div>
  );
}

export function Logbook() {
  const [modal, setModal] = useState(false);
  const [entries, setEntries] = useState([
    { period: "Week 2 · Day 3", date: "10 Jun 2026", title: "User research synthesis and affinity mapping", details: "Worked with the product team to synthesise research findings and document key learning outcomes.", status: "Draft" },
    { period: "Week 2 · Day 2", date: "09 Jun 2026", title: "Wireframing the merchant dashboard", details: "Created responsive wireframes and documented design decisions with the product team.", status: "Saved" },
    { period: "Week 2 · Day 1", date: "08 Jun 2026", title: "Design system onboarding and product review", details: "Reviewed interface standards, reusable components and accessibility requirements.", status: "Saved" },
    { period: "Week 1 · Day 5", date: "05 Jun 2026", title: "Usability testing observation session", details: "Observed a moderated usability session and summarised participant feedback.", status: "Saved" },
  ]);
  const [editing, setEditing] = useState<number | null>(null);
  const [entryTitle, setEntryTitle] = useState("");
  const [entryDetails, setEntryDetails] = useState("");
  const [savedNotice, setSavedNotice] = useState("");
  const [entryError, setEntryError] = useState("");
  const dialogRef = useDialogAccessibility(modal, () => setModal(false));
  const openEntry = (index: number | null) => {
    setEditing(index);
    setEntryTitle(index === null ? "" : entries[index].title);
    setEntryDetails(index === null ? "" : entries[index].details);
    setEntryError("");
    setModal(true);
  };
  const saveEntry = (draft = false) => {
    if (!entryTitle.trim() || !entryDetails.trim()) {
      setEntryError("Enter an activity title and describe your activities and key learnings.");
      return;
    }
    if (editing === null) {
      setEntries((current) => [{ period: "Week 2 · Day 4", date: "11 Jun 2026", title: entryTitle, details: entryDetails, status: draft ? "Draft" : "Saved" }, ...current]);
    } else {
      setEntries((current) => current.map((entry, index) => index === editing ? { ...entry, title: entryTitle, details: entryDetails, status: draft ? "Draft" : "Saved" } : entry));
    }
    setSavedNotice(draft ? "Logbook draft saved." : "Logbook entry saved.");
    setModal(false);
  };
  return (
    <div className="page-stack"><section className="page-intro"><div><h2>Your internship logbook</h2><p>Record daily activities and learning experiences throughout your placement.</p></div><button className="button primary" onClick={()=>openEntry(null)}><Plus size={17}/> Add entry</button></section>
      {savedNotice && <div className="auth-alert info" role="status" aria-live="polite"><CheckCircle2 size={18}/><div><strong>Saved successfully</strong><p>{savedNotice}</p></div></div>}
      <section className="metrics-grid three"><MetricCard icon={BookOpenText} label="Total entries" value={String(entries.length)} note="Across 2 weeks"/><MetricCard icon={CheckCircle2} label="Saved entries" value={String(entries.filter((entry)=>entry.status==="Saved").length)} note="In your logbook" tone="green"/><MetricCard icon={Clock3} label="Drafts" value={String(entries.filter((entry)=>entry.status==="Draft").length)} note="Continue editing" tone="amber"/></section>
      <section className="card logbook-card"><div className="logbook-head"><div><button className="icon-button" aria-label="Previous month"><ChevronLeft size={18}/></button><strong>June 2026</strong><button className="icon-button" aria-label="Next month"><ChevronRight size={18}/></button></div><button className="button tertiary"><CalendarDays size={16}/> Calendar view</button></div><div className="entry-list">{entries.map((entry,index)=><article key={`${entry.date}-${entry.title}`}><div className={`entry-status ${entry.status.toLowerCase()}`}>{entry.status==="Saved"?<Check size={16}/>:<FileText size={15}/>}</div><div><span>{entry.period} · {entry.date}</span><h3>{entry.title}</h3><p>{entry.details}</p><div className="tag-row"><Badge>Product design</Badge><Badge>Collaboration</Badge></div></div><div><Badge tone={entry.status==="Saved"?"green":"slate"}>{entry.status}</Badge><button className="more-button" onClick={()=>openEntry(index)} aria-label={`Edit ${entry.title}`}><Pencil size={16}/></button></div></article>)}</div></section>
      {modal&&<div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="entry-title" aria-describedby="entry-instructions"><button className="modal-backdrop" onClick={()=>setModal(false)} aria-label="Close logbook entry dialog"/><div className="modal" ref={dialogRef} tabIndex={-1}><div className="modal-header"><div><span>LOGBOOK ENTRY</span><h2 id="entry-title">{editing === null ? "Add today’s activity" : "Edit logbook entry"}</h2><p id="entry-instructions">Required fields must be completed before saving.</p></div><button onClick={()=>setModal(false)} aria-label="Close logbook entry dialog"><X size={20}/></button></div>{entryError&&<div className="inline-error" id="entry-error" role="alert"><CircleAlert size={17}/>{entryError}</div>}<form onSubmit={(e)=>{e.preventDefault();saveEntry(false)}}><label>Date<input type="date" defaultValue="2026-06-10"/></label><label>Activity title<input required aria-invalid={Boolean(entryError && !entryTitle.trim())} aria-describedby={entryError ? "entry-error" : undefined} value={entryTitle} onChange={(event)=>{setEntryTitle(event.target.value);setEntryError("");}} placeholder="What did you work on?"/></label><label>Activities and key learnings<textarea required aria-invalid={Boolean(entryError && !entryDetails.trim())} aria-describedby={entryError ? "entry-error" : undefined} rows={5} value={entryDetails} onChange={(event)=>{setEntryDetails(event.target.value);setEntryError("");}} placeholder="Describe your tasks, outcomes and what you learned..."/></label><div className="form-row"><label>Hours spent<input type="number" min="1" max="12" defaultValue="8"/></label><label>Category<select><option>Product design</option><option>Software development</option><option>Research</option><option>Meetings</option></select></label></div><div className="modal-actions"><button type="button" className="button secondary" onClick={()=>saveEntry(true)}>Save as draft</button><button className="button primary">Save entry</button></div></form></div></div>}
    </div>
  );
}

export function CreatePosting() {
  const [result, setResult] = useState<"draft" | "published" | null>(null);
  return (
    <div className="page-stack narrow">
      <section className="page-intro"><div><h2>Create internship posting</h2><p>Publish a clear opportunity for eligible students in the attachment programme.</p></div></section>
      {result && <div className="auth-alert info" role="status"><CheckCircle2 size={18}/><div><strong>{result === "published" ? "Posting published" : "Draft saved"}</strong><p>{result === "published" ? "The internship opportunity is now visible in your active postings." : "Your internship posting has been saved and can be completed later."}</p></div></div>}
      <section className="card posting-form-card">
        <SectionHeader title="Opportunity details" eyebrow="NEW POSTING" />
        <form onSubmit={(event) => { event.preventDefault(); setResult("published"); }}>
          <label>Position title<input required placeholder="e.g. Software Engineering Intern" /></label>
          <label>Opportunity description<textarea required rows={5} placeholder="Describe the internship and the professional learning experience..."/></label>
          <label>Key responsibilities<textarea required rows={5} placeholder="List the tasks and responsibilities the intern will undertake..."/></label>
          <label>Requirements and qualifications<textarea required rows={5} placeholder="Describe required skills, programme background and other qualifications..."/></label>
          <div className="form-row"><label>Number of openings<input required type="number" min="1" defaultValue="1" /></label><label>Duration<select><option>3 months</option><option>4 months</option><option>6 months</option></select></label></div>
          <div className="form-row"><label>Location<input required placeholder="e.g. East Legon, Accra"/></label><label>Work arrangement<select><option>On-site</option><option>Hybrid</option><option>Remote</option></select></label></div>
          <label>Application deadline<input required type="date" /></label>
          <label>Supporting information<textarea rows={4} placeholder="Add reporting arrangements, allowances or other relevant information..."/></label>
          <div className="posting-form-actions"><Link className="button secondary" to="/company/dashboard">Cancel</Link><button className="button secondary" type="button" onClick={() => setResult("draft")}>Save draft</button><button className="button primary">Publish posting</button></div>
        </form>
      </section>
    </div>
  );
}

export function NotificationsPage() {
  const items = [
    ["Applications", "12 new students applied to your active internship postings.", "18 minutes ago", "blue"],
    ["Deadline reminder", "The Quality Assurance Intern posting closes in 2 days.", "Today, 8:30 AM", "amber"],
    ["Interview confirmed", "Mawuli Tetteh accepted your interview invitation for 14 June.", "Yesterday", "green"],
    ["Department message", "The Department Coordinator shared the 2026 attachment guidelines.", "08 Jun 2026", "blue"],
  ];
  return (
    <div className="page-stack">
      <section className="page-intro"><div><h2>Notifications</h2><p>Updates about candidates, postings and programme coordination.</p></div><button className="button secondary"><CheckCircle2 size={16}/> Mark all as read</button></section>
      <section className="card notification-page-list">
        {items.map(([title, copy, time, tone], index) => (
          <article key={title} className={index < 2 ? "unread" : ""}>
            <span className={`notification-page-icon ${tone}`}>{title === "Applications" ? <Users size={18}/> : title === "Interview confirmed" ? <UserCheck size={18}/> : title === "Department message" ? <MessageSquare size={18}/> : <Clock3 size={18}/>}</span>
            <div><strong>{title}</strong><p>{copy}</p><time>{time}</time></div>
            {index < 2 && <i aria-label="Unread" />}
          </article>
        ))}
      </section>
    </div>
  );
}

export function Settings() {
  const { role } = useOutletContext<OutletContext>();
  const [profileSaved, setProfileSaved] = useState(false);
  if (role === "company") {
    return <div className="page-stack narrow"><section className="page-intro"><div><h2>Company profile</h2><p>Manage the organisation details students see on internship postings.</p></div><Badge tone="green">Confirmed</Badge></section>{profileSaved&&<div className="auth-alert info" role="status"><CheckCircle2 size={18}/><div><strong>Profile updated</strong><p>Your company information has been saved.</p></div></div>}<div className="information-note"><ShieldCheck size={18}/><p>Registration confirmed by a University Supervisor. Your opportunities can display verified status.</p></div><section className="card settings-card"><SectionHeader title="Organisation details" eyebrow="COMPANY PROFILE"/><div className="profile-editor"><span className="company-logo xl">mP</span><div><button className="button secondary">Change logo</button><small>PNG or JPG. Recommended size: 400 × 400 px.</small></div></div><form onSubmit={(event)=>{event.preventDefault();setProfileSaved(true)}}><label>Company name<input defaultValue="mPharma Ghana"/></label><div className="form-row"><label>Industry<input defaultValue="Health technology"/></label><label>Registration number<input defaultValue="CS0987652018"/></label></div><label>Company description<textarea rows={5} defaultValue="mPharma is a health technology company improving access to affordable healthcare across Africa."/></label><div className="form-row"><label>Company email<input type="email" defaultValue="careers@mpharma.com"/></label><label>Phone number<input defaultValue="+233 30 290 4475"/></label></div><div className="form-row"><label>Website<input defaultValue="https://mpharma.com"/></label><label>Office location<input defaultValue="East Legon, Accra"/></label></div><button className="button primary">Save company profile</button></form></section></div>;
  }
  return <div className="page-stack narrow"><section className="page-intro"><div><h2>Account settings</h2><p>Manage your profile, communication preferences and account security.</p></div></section>{profileSaved&&<div className="auth-alert info" role="status"><CheckCircle2 size={18}/><div><strong>Profile updated</strong><p>Your personal information has been saved.</p></div></div>}<section className="card settings-card"><SectionHeader title="Profile details" eyebrow="PERSONAL INFORMATION"/><div className="profile-editor"><span className="avatar large-avatar">AM</span><div><button className="button secondary">Change photo</button><small>JPG or PNG. Maximum 2 MB.</small></div></div><form onSubmit={(event)=>{event.preventDefault();setProfileSaved(true)}}><div className="form-row"><label>First name<input defaultValue="Ama"/></label><label>Last name<input defaultValue="Mensah"/></label></div><label>Email address<input type="email" defaultValue="ama.mensah@st.ug.edu.gh"/></label><label>Programme<input defaultValue="BSc Computer Science" disabled/></label><button className="button primary">Save changes</button></form></section></div>;
}

export function NotFound() {
  return <div className="empty-state full"><CircleAlert size={32}/><h2>Page not found</h2><p>The page you are looking for does not exist in this workspace.</p><Link className="button primary" to="/dashboard">Return to overview</Link></div>;
}
