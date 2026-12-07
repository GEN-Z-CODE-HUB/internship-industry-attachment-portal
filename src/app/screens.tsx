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
  Plus,
  Search,
  Send,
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
import { applications, opportunities, students } from "./data";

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
  if (role === "company") return <CompanyDashboard />;
  if (role === "supervisor") return <SupervisorDashboard />;
  if (role === "administrator") return <AdminDashboard />;

  return (
    <div className="page-stack">
      <section className="welcome-row">
        <div><span className="eyebrow">WEDNESDAY, 10 JUNE</span><h2>Good morning, Ama.</h2><p>Keep your internship journey moving. You have two actions due this week.</p></div>
        <Link to="/opportunities" className="button primary"><Search size={17} /> Find an internship</Link>
      </section>
      <section className="metrics-grid four">
        <MetricCard icon={FileText} label="Applications" value="4" note="2 active" />
        <MetricCard icon={Eye} label="Profile views" value="18" note="+6 this week" tone="blue" />
        <MetricCard icon={Star} label="Saved roles" value="7" note="3 closing soon" tone="amber" />
        <MetricCard icon={FileCheck2} label="Profile strength" value="82%" note="Almost complete" tone="green" />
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
            <button className="button secondary">View details</button>
          </div>
        </div>
        <aside className="card actions-card">
          <SectionHeader title="Action centre" eyebrow="NEEDS ATTENTION" />
          <div className="action-list">
            <div><span className="action-icon amber"><Upload size={18} /></span><div><strong>Upload your transcript</strong><small>Required for 2 applications</small></div><ChevronRight size={17} /></div>
            <div><span className="action-icon blue"><CalendarDays size={18} /></span><div><strong>Prepare for interview</strong><small>Scheduled for Friday</small></div><ChevronRight size={17} /></div>
            <div><span className="action-icon green"><FileText size={18} /></span><div><strong>Complete your profile</strong><small>Add skills and interests</small></div><ChevronRight size={17} /></div>
          </div>
          <div className="profile-progress"><div><span>Profile completion</span><strong>82%</strong></div><div className="progress"><i style={{ width: "82%" }} /></div><small>Complete profiles are 3× more likely to be reviewed.</small></div>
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
        <div className="responsive-table">
          <table className="company-postings-table">
            <thead><tr><th>Position</th><th>Applications received</th><th>Application deadline</th><th>Posting status</th><th></th></tr></thead>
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

function SupervisorDashboard() {
  return (
    <div className="page-stack">
      <section className="welcome-row"><div><span className="eyebrow">SUPERVISOR WORKSPACE</span><h2>Good morning, Dr. Owusu.</h2><p>Three student submissions need your review this week.</p></div><button className="button primary"><BookOpenText size={17} /> Review logbooks</button></section>
      <section className="metrics-grid four"><MetricCard icon={Users} label="Assigned students" value="12" note="Across 8 companies" /><MetricCard icon={BookOpenText} label="Pending reviews" value="3" note="Oldest: 2 days" tone="amber" /><MetricCard icon={CheckCircle2} label="Reviewed" value="28" note="This attachment" tone="green" /><MetricCard icon={CalendarDays} label="Site visits" value="4" note="2 upcoming" tone="blue" /></section>
      <section className="card"><SectionHeader title="Student progress" eyebrow="ATTACHMENT MONITORING" action={<button className="button tertiary">View all students</button>} /><StudentTable /></section>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div className="page-stack">
      <section className="welcome-row"><div><span className="eyebrow">DEPARTMENT OVERVIEW</span><h2>2026 attachment programme</h2><p>Computer Science and Information Technology · June–August cycle</p></div><button className="button secondary"><Download size={17} /> Export report</button></section>
      <section className="metrics-grid four"><MetricCard icon={GraduationCap} label="Eligible students" value="428" note="396 registered" /><MetricCard icon={BriefcaseBusiness} label="Placed students" value="312" note="79% placement rate" tone="green" /><MetricCard icon={Building2} label="Partner companies" value="74" note="+9 this cycle" tone="blue" /><MetricCard icon={Users} label="Supervisors" value="26" note="Avg. 12 students" tone="amber" /></section>
      <section className="dashboard-grid"><div className="card"><SectionHeader title="Placement overview" eyebrow="BY PROGRAMME" /><div className="programme-bars">{[["BSc Computer Science",186,220],["BSc Information Technology",96,124],["MSc Computer Science",30,52]].map(([label,placed,total])=><div key={String(label)}><span><strong>{label}</strong><small>{placed} of {total} placed</small></span><div className="progress large"><i style={{width:`${Number(placed)/Number(total)*100}%`}} /></div><b>{Math.round(Number(placed)/Number(total)*100)}%</b></div>)}</div></div><aside className="card"><SectionHeader title="Programme health" eyebrow="KEY INDICATORS" /><div className="health-score"><div><strong>79</strong><span>/100</span></div><p>Programme is progressing well</p></div><div className="health-list"><span><i className="green-dot" />Placement target <strong>On track</strong></span><span><i className="amber-dot" />Supervisor allocation <strong>Attention</strong></span><span><i className="green-dot" />Logbook compliance <strong>Healthy</strong></span></div></aside></section>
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
  const filtered = useMemo(() => opportunities.filter((item) => `${item.title} ${item.company} ${item.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase()) && (mode === "All work modes" || item.mode === mode)), [query, mode]);
  return (
    <div className="page-stack">
      <section className="page-intro"><div><h2>{role === "company" ? "Manage opportunities" : role === "administrator" ? "Partner companies & opportunities" : "Discover your next opportunity"}</h2><p>{role === "company" ? "Create, publish and monitor your open internship roles." : "Explore verified internships from organisations across Ghana."}</p></div>{role === "company" && <button className="button primary"><Plus size={17}/> New opportunity</button>}</section>
      <div className="filter-bar">
        <label className="search-field"><Search size={18}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search roles, companies or skills..." /></label>
        <select value={mode} onChange={(e)=>setMode(e.target.value)} aria-label="Work mode"><option>All work modes</option><option>On-site</option><option>Hybrid</option><option>Remote</option></select>
        <button className="button secondary"><SlidersHorizontal size={17}/> More filters</button>
      </div>
      <div className="results-line"><span><strong>{filtered.length}</strong> opportunities found</span><button>Most relevant <ChevronDown size={15}/></button></div>
      <section className="opportunity-list">
        {filtered.map((item) => (
          <article className="card opportunity-card" key={item.id}>
            <div className="company-logo large" style={{background:item.color}}>{item.initials}</div>
            <div className="opportunity-main"><div className="opportunity-heading"><div><span>{item.company}{item.featured && <Badge tone="blue">Verified</Badge>}</span><h3>{item.title}</h3></div><button className="save-button"><Star size={19}/></button></div><p className="opportunity-meta"><span><MapPin size={15}/>{item.location}</span><span><BriefcaseBusiness size={15}/>{item.mode}</span><span><Clock3 size={15}/>{item.duration}</span></p><div className="tag-row">{item.tags.map((tag)=><Badge key={tag}>{tag}</Badge>)}</div></div>
            <div className="opportunity-side"><span>Applications close</span><strong>{item.deadline}</strong><small>{item.applicants} applicants</small><button className="button primary">{role === "company" ? "Manage role" : "View opportunity"} <ArrowRight size={16}/></button></div>
          </article>
        ))}
        {!filtered.length && <div className="empty-state"><Search size={28}/><h3>No opportunities match those filters</h3><p>Try a broader keyword or clear your work mode filter.</p><button className="button secondary" onClick={()=>{setQuery("");setMode("All work modes")}}>Clear filters</button></div>}
      </section>
    </div>
  );
}

export function Applications() {
  const { role } = useOutletContext<OutletContext>();
  if (role === "company") return <div className="page-stack"><section className="page-intro"><div><h2>Candidate applications</h2><p>Review applicants and move candidates through your recruitment pipeline.</p></div><button className="button secondary"><Download size={17}/> Export applications</button></section><div className="filter-bar"><label className="search-field"><Search size={18}/><input placeholder="Search candidates..."/></label><button className="button secondary"><Filter size={17}/> Filter</button></div><section className="card"><CandidateTable expanded /></section></div>;
  return (
    <div className="page-stack">
      <section className="page-intro"><div><h2>Track your applications</h2><p>Follow every application from submission through to the final decision.</p></div></section>
      <div className="tab-bar"><button className="active">All applications <b>4</b></button><button>Active <b>3</b></button><button>Completed <b>1</b></button></div>
      <section className="card table-card">
        <div className="table-tools"><label className="search-field small"><Search size={17}/><input placeholder="Search applications..."/></label><button className="button secondary"><ListFilter size={16}/> Filter</button></div>
        <div className="responsive-table"><table><thead><tr><th>Company & role</th><th>Date applied</th><th>Status</th><th>Next step</th><th></th></tr></thead><tbody>{applications.map((item)=><tr key={item.company}><td><strong>{item.role}</strong><span>{item.company}</span></td><td>{item.date}</td><td><Badge tone={item.tone}>{item.status}</Badge></td><td>{item.status==="Interview" ? "Interview · 12 Jun" : item.status==="Shortlisted" ? "Awaiting interview" : item.status==="Under review" ? "Company review" : "Application closed"}</td><td><button className="more-button"><MoreHorizontal size={19}/></button></td></tr>)}</tbody></table></div>
        <div className="pagination"><span>Showing 1–4 of 4</span><div><button disabled><ChevronLeft size={16}/></button><button className="active">1</button><button disabled><ChevronRight size={16}/></button></div></div>
      </section>
    </div>
  );
}

function CandidateTable({ expanded = false }: { expanded?: boolean }) {
  const rows = [["Abena Kusi","BSc Computer Science","Software Engineering Intern","2 hours ago","New"],["Kojo Frimpong","BSc Information Technology","Product Design Intern","Yesterday","Shortlisted"],["Mawuli Tetteh","BSc Computer Science","Data Analytics Intern","08 Jun 2026","Review"]];
  return <div className="responsive-table compact"><table><thead><tr><th>Candidate</th><th>{expanded ? "Programme" : "Applied for"}</th>{expanded && <th>Applied for</th>}<th>Submitted</th><th>Status</th><th></th></tr></thead><tbody>{rows.map((r)=><tr key={r[0]}><td><span className="candidate"><i>{r[0].split(" ").map(n=>n[0]).join("")}</i><strong>{r[0]}</strong></span></td><td>{r[1]}</td>{expanded&&<td>{r[2]}</td>}<td>{r[3]}</td><td><Badge tone={r[4]==="Shortlisted"?"green":"blue"}>{r[4]}</Badge></td><td><button className="more-button"><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table></div>;
}

export function Placement() {
  const { role } = useOutletContext<OutletContext>();
  if (role === "student") return (
    <div className="page-stack"><section className="page-intro"><div><h2>Your active placement</h2><p>Track your attachment details, key contacts and completion progress.</p></div><Badge tone="green">Active placement</Badge></section>
      <section className="placement-hero card"><div className="company-logo xl">Hu</div><div><span>HOST ORGANISATION</span><h2>Hubtel Ghana</h2><p>Product Design Intern · Kokomlemle, Accra</p><div className="tag-row"><Badge tone="blue">03 Jun – 30 Aug 2026</Badge><Badge>On-site</Badge></div></div><button className="button secondary">View agreement</button></section>
      <section className="metrics-grid three"><MetricCard icon={CalendarDays} label="Days completed" value="8 / 89" note="9% of placement"/><MetricCard icon={BookOpenText} label="Logbook entries" value="6" note="1 draft" tone="blue"/><MetricCard icon={CheckCircle2} label="Reviews approved" value="4" note="2 awaiting review" tone="green"/></section>
      <section className="dashboard-grid"><div className="card"><SectionHeader title="Placement timeline" eyebrow="IMPORTANT MILESTONES"/><div className="timeline">{[["Orientation completed","03 Jun 2026",true],["First supervisor check-in","17 Jun 2026",false],["Mid-placement evaluation","16 Jul 2026",false],["Final evaluation","28 Aug 2026",false]].map(([a,b,c])=><div key={String(a)}><i className={c?"complete":""}>{c?<Check size={13}/>:null}</i><span><strong>{a}</strong><small>{b}</small></span></div>)}</div></div><aside className="card"><SectionHeader title="Key contacts" eyebrow="SUPPORT"/><div className="contact-list"><div><span className="avatar">DO</span><p><strong>Dr. Emmanuel Owusu</strong><small>Academic supervisor</small><a href="mailto:e.owusu@example.com">e.owusu@example.com</a></p></div><div><span className="avatar alt">NA</span><p><strong>Nana Akua Addo</strong><small>Industry supervisor</small><a href="mailto:nana.addo@example.com">nana.addo@example.com</a></p></div></div></aside></section>
    </div>
  );
  return <div className="page-stack"><section className="page-intro"><div><h2>{role==="supervisor"?"Assigned students":"Students & placements"}</h2><p>Monitor attachment progress and identify students who need support.</p></div><button className="button secondary"><Download size={17}/> Export list</button></section><section className="card"><div className="table-tools"><label className="search-field small"><Search size={17}/><input placeholder="Search students or companies..."/></label><button className="button secondary"><Filter size={16}/> Filter</button></div><StudentTable /></section></div>;
}

function StudentTable() {
  return <div className="responsive-table"><table><thead><tr><th>Student</th><th>Programme</th><th>Host company</th><th>Progress</th><th>Status</th><th></th></tr></thead><tbody>{students.map((s)=><tr key={s.name}><td><span className="candidate"><i>{s.name.split(" ").map(n=>n[0]).join("")}</i><strong>{s.name}</strong></span></td><td>{s.programme}</td><td>{s.company}</td><td><span className="table-progress"><i><b style={{width:`${s.progress}%`}}/></i>{s.progress}%</span></td><td><Badge tone={s.status==="On track"?"green":"amber"}>{s.status}</Badge></td><td><button className="more-button"><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table></div>;
}

export function Logbook() {
  const { role } = useOutletContext<OutletContext>();
  const [modal, setModal] = useState(false);
  const entries = [["Week 2 · Day 3","10 Jun 2026","User research synthesis and affinity mapping","Draft"],["Week 2 · Day 2","09 Jun 2026","Wireframing the merchant dashboard","Submitted"],["Week 2 · Day 1","08 Jun 2026","Design system onboarding and product review","Approved"],["Week 1 · Day 5","05 Jun 2026","Usability testing observation session","Approved"]];
  return (
    <div className="page-stack"><section className="page-intro"><div><h2>{role==="supervisor"?"Logbook reviews":"Your digital logbook"}</h2><p>{role==="supervisor"?"Review weekly submissions and provide constructive feedback.":"Record your daily activities, skills and reflections throughout your placement."}</p></div>{role==="student"&&<button className="button primary" onClick={()=>setModal(true)}><Plus size={17}/> Add entry</button>}</section>
      <section className="metrics-grid three"><MetricCard icon={BookOpenText} label="Total entries" value="6" note="Across 2 weeks"/><MetricCard icon={CheckCircle2} label="Approved" value="4" note="By your supervisor" tone="green"/><MetricCard icon={Clock3} label="Pending" value="1" note="Awaiting review" tone="amber"/></section>
      <section className="card logbook-card"><div className="logbook-head"><div><button className="icon-button"><ChevronLeft size={18}/></button><strong>June 2026</strong><button className="icon-button"><ChevronRight size={18}/></button></div><button className="button tertiary"><CalendarDays size={16}/> Calendar view</button></div><div className="entry-list">{entries.map((entry)=><article key={entry[0]}><div className={`entry-status ${entry[3].toLowerCase()}`}>{entry[3]==="Approved"?<Check size={16}/>:entry[3]==="Submitted"?<Send size={15}/>:<FileText size={15}/>}</div><div><span>{entry[0]} · {entry[1]}</span><h3>{entry[2]}</h3><p>Worked with the product team and documented key learnings, decisions and follow-up actions from the session.</p><div className="tag-row"><Badge>Product design</Badge><Badge>Collaboration</Badge></div></div><div><Badge tone={entry[3]==="Approved"?"green":entry[3]==="Submitted"?"blue":"slate"}>{entry[3]}</Badge><button className="more-button"><MoreHorizontal size={18}/></button></div></article>)}</div></section>
      {modal&&<div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="entry-title"><button className="modal-backdrop" onClick={()=>setModal(false)} aria-label="Close modal"/><div className="modal"><div className="modal-header"><div><span>LOGBOOK ENTRY</span><h2 id="entry-title">Add today’s activity</h2></div><button onClick={()=>setModal(false)}><X size={20}/></button></div><form onSubmit={(e)=>{e.preventDefault();setModal(false)}}><label>Date<input type="date" defaultValue="2026-06-10"/></label><label>Activity title<input required placeholder="What did you work on?"/></label><label>Activities and key learnings<textarea required rows={5} placeholder="Describe your tasks, outcomes and what you learned..."/></label><div className="form-row"><label>Hours spent<input type="number" min="1" max="12" defaultValue="8"/></label><label>Category<select><option>Product design</option><option>Software development</option><option>Research</option><option>Meetings</option></select></label></div><div className="modal-actions"><button type="button" className="button secondary" onClick={()=>setModal(false)}>Save as draft</button><button className="button primary">Submit entry</button></div></form></div></div>}
    </div>
  );
}

export function Reports() {
  return <div className="page-stack"><section className="page-intro"><div><h2>Programme reports</h2><p>Review placement, participation and compliance data for the current cycle.</p></div><button className="button primary"><Download size={17}/> Generate report</button></section><div className="filter-bar"><select aria-label="Academic year"><option>2026/2027 academic year</option></select><select aria-label="Programme"><option>All programmes</option><option>BSc Computer Science</option><option>BSc Information Technology</option></select><select aria-label="Cycle"><option>June–August cycle</option></select></div><section className="metrics-grid four"><MetricCard icon={Users} label="Participation" value="396" note="92.5% registered"/><MetricCard icon={BriefcaseBusiness} label="Placement rate" value="78.8%" note="+6.2% vs 2025" tone="green"/><MetricCard icon={BookOpenText} label="Logbook compliance" value="86%" note="340 students" tone="blue"/><MetricCard icon={CircleAlert} label="Needs support" value="19" note="4.8% of students" tone="amber"/></section><section className="card report-list"><SectionHeader title="Available reports" eyebrow="EXPORTS"/>{[["Placement status report","Student placements grouped by programme, company and status."],["Supervisor allocation report","Supervisor assignments, workloads and unallocated students."],["Logbook compliance report","Submission frequency, missing entries and review status."],["Company participation report","Partner organisations, opportunities and hosted students."]].map(([a,b])=><div key={a}><span className="report-icon"><FileText size={20}/></span><p><strong>{a}</strong><small>{b}</small></p><button className="button tertiary"><Download size={16}/> Export CSV</button></div>)}</section></div>;
}

export function CreatePosting() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="page-stack narrow">
      <section className="page-intro"><div><h2>Create internship posting</h2><p>Publish a clear opportunity for eligible students in the attachment programme.</p></div></section>
      {saved && <div className="auth-alert info" role="status"><CheckCircle2 size={18}/><div><strong>Draft saved</strong><p>Your internship posting has been saved and is ready for review.</p></div></div>}
      <section className="card posting-form-card">
        <SectionHeader title="Opportunity details" eyebrow="NEW POSTING" />
        <form onSubmit={(event) => { event.preventDefault(); setSaved(true); }}>
          <label>Position title<input required placeholder="e.g. Software Engineering Intern" /></label>
          <div className="form-row"><label>Work arrangement<select><option>On-site</option><option>Hybrid</option><option>Remote</option></select></label><label>Application deadline<input required type="date" /></label></div>
          <div className="form-row"><label>Number of openings<input required type="number" min="1" defaultValue="1" /></label><label>Duration<select><option>3 months</option><option>4 months</option><option>6 months</option></select></label></div>
          <label>Role description<textarea required rows={6} placeholder="Describe the role, responsibilities and learning opportunities..." /></label>
          <label>Required skills<input required placeholder="e.g. React, TypeScript, communication" /></label>
          <div className="posting-form-actions"><Link className="button secondary" to="/company/dashboard">Cancel</Link><button className="button secondary" type="button" onClick={() => setSaved(true)}>Save draft</button><button className="button primary">Review posting</button></div>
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
  if (role === "company") {
    return <div className="page-stack narrow"><section className="page-intro"><div><h2>Company profile</h2><p>Manage the organisation details students see on internship postings.</p></div></section><section className="card settings-card"><SectionHeader title="Organisation details" eyebrow="COMPANY PROFILE"/><div className="profile-editor"><span className="company-logo xl">mP</span><div><button className="button secondary">Change logo</button><small>PNG or JPG. Recommended size: 400 × 400 px.</small></div></div><form><label>Company name<input defaultValue="mPharma Ghana"/></label><div className="form-row"><label>Industry<input defaultValue="Health technology"/></label><label>Company size<select defaultValue="201–500 employees"><option>51–200 employees</option><option>201–500 employees</option><option>501+ employees</option></select></label></div><label>Company email<input type="email" defaultValue="careers@mpharma.com"/></label><label>Office location<input defaultValue="East Legon, Accra"/></label><label>About the company<textarea rows={5} defaultValue="mPharma is a health technology company improving access to affordable healthcare across Africa."/></label><button className="button primary">Save company profile</button></form></section></div>;
  }
  return <div className="page-stack narrow"><section className="page-intro"><div><h2>Account settings</h2><p>Manage your profile, communication preferences and account security.</p></div></section><section className="card settings-card"><SectionHeader title="Profile details" eyebrow="PERSONAL INFORMATION"/><div className="profile-editor"><span className="avatar large-avatar">AM</span><div><button className="button secondary">Change photo</button><small>JPG or PNG. Maximum 2 MB.</small></div></div><form><div className="form-row"><label>First name<input defaultValue="Ama"/></label><label>Last name<input defaultValue="Mensah"/></label></div><label>Email address<input type="email" defaultValue="ama.mensah@st.ug.edu.gh"/></label><label>Programme<input defaultValue="BSc Computer Science" disabled/></label><button className="button primary">Save changes</button></form></section></div>;
}

export function NotFound() {
  return <div className="empty-state full"><CircleAlert size={32}/><h2>Page not found</h2><p>The page you are looking for does not exist in this workspace.</p><Link className="button primary" to="/dashboard">Return to overview</Link></div>;
}
