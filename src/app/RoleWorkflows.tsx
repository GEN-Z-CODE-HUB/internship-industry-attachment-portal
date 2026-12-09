import { FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock3,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Filter,
  GraduationCap,
  Info,
  MapPin,
  MessageSquare,
  Pencil,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Upload,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { opportunities } from "./data";
import type { DemoApplication, DemoReport } from "./DemoState";
import { useDemoState } from "./DemoState";
import { useDialogAccessibility } from "./useDialogAccessibility";

function Status({ children }: { children: string }) {
  const tone = children === "Accepted" || children === "Confirmed" || children === "Passed" || children === "Active"
    ? "green"
    : children === "Rejected" || children === "Not Passed"
      ? "red"
      : children === "Pending Review" || children === "Under Review" || children === "Pending" || children === "Draft"
        ? "amber"
        : children === "Closed"
          ? "slate"
        : "blue";
  return <span className={`workflow-status ${tone}`} aria-label={`Status: ${children}`}>{children}</span>;
}

function EmptyState({ icon: Icon = FileText, title, copy, action }: { icon?: React.ElementType; title: string; copy: string; action?: React.ReactNode }) {
  return <div className="workflow-empty"><span><Icon size={24}/></span><h3>{title}</h3><p>{copy}</p>{action}</div>;
}

function ConfirmDialog({ title, copy, confirmLabel, tone = "primary", onClose, onConfirm }: { title: string; copy: string; confirmLabel: string; tone?: "primary" | "danger"; onClose: () => void; onConfirm: () => void }) {
  const dialogRef = useDialogAccessibility(true, onClose);
  return <div className="workflow-modal-layer" role="dialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-description"><button className="workflow-modal-backdrop" aria-label="Close confirmation dialog" onClick={onClose}/><div className="workflow-confirm" ref={dialogRef} tabIndex={-1}><span className={`workflow-confirm-icon ${tone}`}><CircleAlert size={22}/></span><h2 id="confirm-title">{title}</h2><p id="confirm-description">{copy}</p><div><button className="button secondary" onClick={onClose}>Cancel</button><button className={`button ${tone === "danger" ? "danger" : "primary"}`} onClick={onConfirm}>{confirmLabel}</button></div></div></div>;
}

export function OpportunityDetails() {
  const { id } = useParams();
  const opportunity = opportunities.find((item) => String(item.id) === id) || opportunities[0];
  return <div className="page-stack workflow-page">
    <div className="breadcrumb"><Link to="/opportunities"><ArrowLeft size={14}/> Opportunities</Link><ChevronRight size={13}/><span>{opportunity.title}</span></div>
    <section className="card opportunity-detail-hero">
      <div className="company-logo xl" style={{ background: opportunity.color }}>{opportunity.initials}</div>
      <div><span>{opportunity.company}</span><h2>{opportunity.title}</h2><p><MapPin size={15}/>{opportunity.location}<i/> <BriefcaseBusiness size={15}/>{opportunity.mode}<i/> <Clock3 size={15}/>{opportunity.duration}</p></div>
      <div><small>Applications close</small><strong>{opportunity.deadline}</strong><Link className="button primary" to={`/opportunities/${opportunity.id}/apply`}>Apply now <ArrowRight size={16}/></Link></div>
    </section>
    <div className="workflow-two-column">
      <section className="card rich-content">
        <h3>About the opportunity</h3><p>Join {opportunity.company} for a structured internship designed to give students meaningful experience on real projects while learning from experienced professionals.</p>
        <h3>Key responsibilities</h3><ul><li>Support the delivery of assigned projects and document progress clearly.</li><li>Collaborate with cross-functional team members and participate in weekly planning.</li><li>Research practical solutions and present findings to the internship supervisor.</li><li>Maintain professional standards and comply with company policies.</li></ul>
        <h3>Requirements and qualifications</h3><ul><li>Currently enrolled in a relevant undergraduate programme.</li><li>Strong written and verbal communication skills.</li><li>Interest in {opportunity.tags.join(", ")}.</li><li>Ability to work independently and as part of a team.</li></ul>
        <h3>How to apply</h3><p>Complete the portal application form and attach your current CV. Review your information carefully before submitting.</p>
      </section>
      <aside className="card opportunity-facts"><h3>Opportunity details</h3><dl><div><dt>Company</dt><dd>{opportunity.company}</dd></div><div><dt>Location</dt><dd>{opportunity.location}</dd></div><div><dt>Work mode</dt><dd>{opportunity.mode}</dd></div><div><dt>Duration</dt><dd>{opportunity.duration}</dd></div><div><dt>Open positions</dt><dd>3 positions</dd></div></dl><div className="verified-note"><ShieldCheck size={18}/><p><strong>Verified opportunity</strong><span>Published by a confirmed partner company.</span></p></div></aside>
    </div>
  </div>;
}

export function StudentApplicationFlow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addApplication } = useDemoState();
  const opportunity = opportunities.find((item) => String(item.id) === id) || opportunities[0];
  const [step, setStep] = useState(1);
  const [motivation, setMotivation] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  const continueToReview = (event: FormEvent) => {
    event.preventDefault();
    if (motivation.trim().length < 40 || !fileName) {
      setError("Add a short motivation statement and attach your CV before continuing.");
      return;
    }
    setError("");
    setStep(2);
  };
  const submit = () => {
    addApplication({ id: `app-${Date.now()}`, student: "Ama Mensah", programme: "BSc Computer Science", company: opportunity.company, position: opportunity.title, appliedOn: "10 Jun 2026", updatedOn: "10 Jun 2026", status: "Submitted" });
    setStep(3);
  };

  return <div className="page-stack workflow-page narrow-workflow">
    <div className="breadcrumb"><Link to={`/opportunities/${opportunity.id}`}><ArrowLeft size={14}/> Opportunity details</Link><ChevronRight size={13}/><span>Apply</span></div>
    <section className="application-stepper">{["Application", "Review", "Confirmation"].map((label, index) => <div className={step >= index + 1 ? "active" : ""} key={label}><span>{step > index + 1 ? <Check size={13}/> : index + 1}</span><strong>{label}</strong></div>)}</section>
    {step === 1 && <section className="card application-form-card"><div className="workflow-heading"><span>APPLICATION</span><h2>{opportunity.title}</h2><p>{opportunity.company} · {opportunity.location}</p></div>{error && <div className="inline-error" role="alert"><CircleAlert size={17}/>{error}</div>}<form onSubmit={continueToReview}>
      <div className="form-section"><h3>Student information</h3><div className="form-row"><label>Full name<input value="Ama Mensah" disabled/></label><label>Student ID<input value="10984261" disabled/></label></div><div className="form-row"><label>Programme<input value="BSc Computer Science" disabled/></label><label>University email<input value="ama.mensah@st.ug.edu.gh" disabled/></label></div></div>
      <div className="form-section"><h3>Application details</h3><label>Why are you interested in this opportunity?<textarea rows={6} value={motivation} onChange={(event) => setMotivation(event.target.value)} placeholder="Describe your interest, relevant skills and what you hope to learn..."/></label><small className="character-count">{motivation.length} characters · minimum 40</small>
      <label>Current CV<div className={`file-drop ${fileName ? "has-file" : ""}`}><Upload size={22}/><span>{fileName || "Choose a PDF document or drag it here"}</span><input aria-label="Upload CV" type="file" accept=".pdf" onChange={(event) => setFileName(event.target.files?.[0]?.name || "Ama_Mensah_CV.pdf")}/></div></label></div>
      <div className="workflow-actions"><Link className="button secondary" to={`/opportunities/${opportunity.id}`}>Cancel</Link><button className="button primary">Review application <ArrowRight size={16}/></button></div>
    </form></section>}
    {step === 2 && <section className="card application-review"><div className="workflow-heading"><span>REVIEW BEFORE SUBMISSION</span><h2>Check your application</h2><p>Submitted applications can be viewed but not edited.</p></div><div className="review-block"><span>Opportunity</span><strong>{opportunity.title}</strong><p>{opportunity.company}</p></div><div className="review-block"><span>Applicant</span><strong>Ama Mensah</strong><p>BSc Computer Science · 10984261</p></div><div className="review-block"><span>Motivation</span><p>{motivation}</p></div><div className="review-block"><span>Supporting document</span><strong><FileText size={16}/>{fileName}</strong></div><label className="review-confirm"><input type="checkbox" defaultChecked/><span><Check size={12}/></span>I confirm that the information provided is accurate.</label><div className="workflow-actions"><button className="button secondary" onClick={() => setStep(1)}>Back to edit</button><button className="button primary" onClick={submit}>Submit application <Send size={16}/></button></div></section>}
    {step === 3 && <section className="card workflow-success" role="status" aria-live="polite"><span><CheckCircle2 size={32}/></span><h2>Application submitted</h2><p>Your application for <strong>{opportunity.title}</strong> at {opportunity.company} has been submitted successfully.</p><div><button className="button secondary" onClick={() => navigate("/opportunities")}>Browse more opportunities</button><button className="button primary" onClick={() => navigate("/applications")}>View my applications</button></div></section>}
  </div>;
}

export function StudentApplicationsPage() {
  const { applications } = useDemoState();
  const studentApplications = applications.filter((item) => item.student === "Ama Mensah");
  return <div className="page-stack"><section className="page-intro"><div><h2>My applications</h2><p>Track every submission, decision and next step in one place.</p></div><Link className="button primary" to="/opportunities"><Search size={16}/> Find opportunities</Link></section><div className="workflow-tabs"><button className="active">All <b>{studentApplications.length}</b></button><button>Submitted</button><button>Under review</button><button>Decisions</button></div><section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Student applications and current statuses</caption><thead><tr><th scope="col">Company & position</th><th scope="col">Date applied</th><th scope="col">Status</th><th scope="col">Last updated</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead><tbody>{studentApplications.map((application) => <tr key={application.id}><td><strong>{application.position}</strong><span>{application.company}</span></td><td>{application.appliedOn}</td><td><Status>{application.status}</Status></td><td>{application.updatedOn}</td><td><Link className="table-action" to={`/applications/${application.id}`}>View <ArrowRight size={14}/></Link></td></tr>)}</tbody></table></div></section></div>;
}

export function StudentApplicationDetails() {
  const { id } = useParams();
  const { applications } = useDemoState();
  const application = applications.find((item) => item.id === id);
  if (!application) return <EmptyState title="Application not found" copy="This application is not available in the current demonstration state." action={<Link className="button primary" to="/applications">Back to applications</Link>}/>;
  return <div className="page-stack workflow-page"><div className="breadcrumb"><Link to="/applications"><ArrowLeft size={14}/> My applications</Link><ChevronRight size={13}/><span>Application details</span></div><section className="card application-detail-hero"><div><span>APPLICATION</span><h2>{application.position}</h2><p>{application.company}</p></div><Status>{application.status}</Status></section><div className="workflow-two-column"><section className="card detail-list"><h3>Application information</h3><dl><div><dt>Applicant</dt><dd>{application.student}</dd></div><div><dt>Programme</dt><dd>{application.programme}</dd></div><div><dt>Date applied</dt><dd>{application.appliedOn}</dd></div><div><dt>Last updated</dt><dd>{application.updatedOn}</dd></div></dl><h3>Supporting documents</h3><button className="document-row"><FileText size={18}/><span><strong>Ama_Mensah_CV.pdf</strong><small>PDF document · 1.2 MB</small></span><Download size={16}/></button></section><aside className="card application-timeline"><h3>Application timeline</h3>{["Application submitted", application.status !== "Submitted" ? "Company review started" : null, application.status === "Accepted" ? "Application accepted" : application.status === "Rejected" ? "Application not selected" : null].filter(Boolean).map((item, index) => <div key={String(item)}><i className="complete"><Check size={12}/></i><span><strong>{item}</strong><small>{index === 0 ? application.appliedOn : application.updatedOn}</small></span></div>)}</aside></div></div>;
}

export function StudentInterviews() {
  const { applications } = useDemoState();
  const interviews = applications.filter((item) => item.student === "Ama Mensah" && item.interview);
  return <div className="page-stack"><section className="page-intro"><div><h2>Interviews</h2><p>View interview schedules created by company representatives.</p></div></section>{interviews.length ? <section className="interview-grid">{interviews.map((item) => <article className="card interview-card" key={item.id}><div className="interview-date"><span>{item.interview!.date.split(" ")[1]}</span><strong>{item.interview!.date.split(" ")[0]}</strong></div><div><Status>{item.interview!.status}</Status><h3>{item.position}</h3><p>{item.company}</p><dl><div><Clock3 size={15}/><span>{item.interview!.time}</span></div><div><MapPin size={15}/><span>{item.interview!.location}</span></div></dl></div><Link to={`/applications/${item.id}`} className="button secondary">View application</Link></article>)}</section> : <EmptyState icon={CalendarDays} title="No interviews scheduled" copy="Interview details will appear here when a company schedules one for an accepted application."/>}</div>;
}

export function StudentNotificationsPage() {
  const { applications, placements } = useDemoState();
  const studentApplications = applications.filter((item) => item.student === "Ama Mensah");
  const items = [
    { title: "Application status updated", copy: `${studentApplications[0]?.company || "A company"} is reviewing your application.`, time: "18 minutes ago", icon: FileText, tone: "blue" },
    { title: "Interview information available", copy: "Hubtel Ghana scheduled your Product Design Intern interview.", time: "Yesterday", icon: CalendarDays, tone: "green" },
    ...(placements.some((item) => item.student === "Ama Mensah") ? [{ title: "Formal placement created", copy: "Your confirmed placement details are now available.", time: "Today", icon: BriefcaseBusiness, tone: "green" }] : []),
    { title: "New opportunities published", copy: "Five opportunities matching your profile were added this week.", time: "08 Jun 2026", icon: Search, tone: "amber" },
  ];
  return <div className="page-stack"><section className="page-intro"><div><h2>Notifications</h2><p>Application, interview, placement and opportunity updates.</p></div><button className="button secondary"><CheckCircle2 size={16}/> Mark all as read</button></section><section className="card notification-page-list">{items.map(({ title, copy, time, icon: Icon, tone }, index) => <article key={title} className={index < 2 ? "unread" : ""}><span className={`notification-page-icon ${tone}`}><Icon size={18}/></span><div><strong>{title}</strong><p>{copy}</p><time>{time}</time></div>{index < 2 && <i aria-label="Unread"/>}</article>)}</section></div>;
}

export function StudentPlacementPage() {
  const { placements } = useDemoState();
  const placement = placements.find((item) => item.student === "Ama Mensah");
  return <div className="page-stack"><section className="page-intro"><div><h2>My placement</h2><p>Formal placement information created by your host company.</p></div>{placement && <Status>{placement.status}</Status>}</section>{placement ? <><section className="card placement-detail"><span className="company-logo xl">mP</span><div><span>HOST COMPANY</span><h2>{placement.company}</h2><p>{placement.position}</p></div><Status>{placement.status}</Status></section><section className="card detail-list"><h3>Placement details</h3><dl><div><dt>Start date</dt><dd>{placement.startDate}</dd></div><div><dt>End date</dt><dd>{placement.endDate}</dd></div><div><dt>Placement status</dt><dd>{placement.status}</dd></div><div><dt>Instructions</dt><dd>{placement.instructions}</dd></div></dl><div className="information-note"><Info size={18}/><p>This formal placement was created by the Company Representative after the interview process.</p></div></section></> : <EmptyState icon={BriefcaseBusiness} title="No formal placement yet" copy="An accepted application is not a placement. Your formal placement will appear here only after the company completes the interview process and explicitly creates it." action={<Link className="button secondary" to="/applications">View application progress</Link>}/>}</div>;
}

const companyPostings = [
  { id: "software-engineering", title: "Software Engineering Intern", applications: 42, deadline: "18 Jun 2026", status: "Active", location: "East Legon, Accra", openings: 3 },
  { id: "product-design", title: "Product Design Intern", applications: 31, deadline: "22 Jun 2026", status: "Active", location: "East Legon, Accra", openings: 2 },
  { id: "data-analytics", title: "Data Analytics Intern", applications: 28, deadline: "30 Jun 2026", status: "Active", location: "East Legon, Accra", openings: 2 },
  { id: "quality-assurance", title: "Quality Assurance Intern", applications: 19, deadline: "12 Jun 2026", status: "Closed", location: "East Legon, Accra", openings: 1 },
  { id: "product-operations", title: "Product Operations Intern", applications: 0, deadline: "15 Jul 2026", status: "Draft", location: "Accra", openings: 2 },
];

export function CompanyPostingsPage() {
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = companyPostings.filter((posting) => (tab === "All" || posting.status === tab) && posting.title.toLowerCase().includes(query.toLowerCase()));
  return <div className="page-stack"><section className="page-intro"><div><h2>Internship postings</h2><p>Create, publish and manage your company’s internship opportunities.</p></div><Link className="button primary" to="/company/postings/new"><Plus size={16}/> Create posting</Link></section><section className="metrics-grid four"><article className="metric-card"><span className="metric-icon"><BriefcaseBusiness size={20}/></span><div className="metric-meta"><span>All Postings</span><strong>{companyPostings.length}</strong><small>Across all statuses</small></div></article><article className="metric-card"><span className="metric-icon tone-green"><CheckCircle2 size={20}/></span><div className="metric-meta"><span>Active</span><strong>3</strong><small>Accepting applications</small></div></article><article className="metric-card"><span className="metric-icon tone-amber"><FileText size={20}/></span><div className="metric-meta"><span>Drafts</span><strong>1</strong><small>Not visible to students</small></div></article><article className="metric-card"><span className="metric-icon tone-blue"><Clock3 size={20}/></span><div className="metric-meta"><span>Closed</span><strong>1</strong><small>Application period ended</small></div></article></section><div className="workflow-tabs">{["All","Active","Draft","Closed"].map((item)=><button key={item} className={tab===item?"active":""} onClick={()=>setTab(item)}>{item} <b>{item==="All"?5:item==="Active"?3:1}</b></button>)}</div><div className="filter-bar"><label className="search-field"><Search size={17}/><input aria-label="Search internship postings" value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search internship postings..."/></label><select aria-label="Sort postings"><option>Most recent</option><option>Deadline soonest</option><option>Most applications</option></select></div><section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Company internship postings</caption><thead><tr><th scope="col">Position</th><th scope="col">Applications</th><th scope="col">Openings</th><th scope="col">Deadline</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead><tbody>{filtered.map((posting)=><tr key={posting.id}><td><strong>{posting.title}</strong><span>{posting.location}</span></td><td>{posting.applications}</td><td>{posting.openings}</td><td>{posting.deadline}</td><td><Status>{posting.status}</Status></td><td><div className="table-action-group"><Link className="table-action" to={`/company/postings/${posting.id}`}>View</Link><Link className="table-action" to={`/company/postings/${posting.id}/edit`}><Pencil size={13}/> Edit</Link></div></td></tr>)}</tbody></table></div>{!filtered.length&&<EmptyState icon={Search} title="No postings found" copy="Try another status tab or search term."/>}</section></div>;
}

export function CompanyPostingDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const editing = location.pathname.endsWith("/edit");
  const posting = companyPostings.find((item) => item.id === id) || companyPostings[0];
  const [saved, setSaved] = useState(false);
  const [postingStatus, setPostingStatus] = useState(posting.status);
  if (editing) return <div className="page-stack narrow-workflow"><div className="breadcrumb"><Link to={`/company/postings/${posting.id}`}><ArrowLeft size={14}/> Posting details</Link><ChevronRight size={13}/><span>Edit</span></div>{saved&&<div className="auth-alert info" role="status"><CheckCircle2 size={18}/><div><strong>Posting updated</strong><p>Your changes have been saved successfully.</p></div></div>}<section className="card posting-form-card"><div className="workflow-heading"><span>EDIT POSTING</span><h2>{posting.title}</h2><p>Update the opportunity information and publishing details.</p></div><form onSubmit={(event)=>{event.preventDefault();setSaved(true)}}><label>Position title<input required defaultValue={posting.title}/></label><label>Opportunity description<textarea required rows={5} defaultValue="Join mPharma’s engineering team and contribute to digital products that improve access to healthcare across Africa."/></label><label>Responsibilities<textarea required rows={5} defaultValue="Support feature delivery, test implementations, document progress and participate in engineering planning sessions."/></label><label>Requirements<textarea required rows={5} defaultValue="Current Computer Science or Information Technology student with foundational JavaScript and web development knowledge."/></label><div className="form-row"><label>Number of positions<input type="number" min="1" defaultValue={posting.openings}/></label><label>Application deadline<input type="date" defaultValue="2026-06-18"/></label></div><label>Location<input defaultValue={posting.location}/></label><div className="workflow-actions"><Link className="button secondary" to={`/company/postings/${posting.id}`}>Cancel</Link><button className="button primary">Save changes</button></div></form></section></div>;
  return <div className="page-stack workflow-page"><div className="breadcrumb"><Link to="/company/postings"><ArrowLeft size={14}/> Internship postings</Link><ChevronRight size={13}/><span>{posting.title}</span></div>{postingStatus==="Closed"&&posting.status!=="Closed"&&<div className="auth-alert info" role="status"><CheckCircle2 size={18}/><div><strong>Posting closed</strong><p>The opportunity is no longer accepting applications.</p></div></div>}<section className="card application-detail-hero"><div><span>INTERNSHIP POSTING</span><h2>{posting.title}</h2><p>mPharma Ghana · {posting.location}</p></div><Status>{postingStatus}</Status></section><div className="workflow-two-column"><section className="card rich-content"><h3>Opportunity description</h3><p>Join mPharma’s product and engineering organisation to contribute to practical healthcare technology projects while learning from experienced professionals.</p><h3>Responsibilities</h3><ul><li>Support assigned feature and quality-improvement work.</li><li>Participate in planning, documentation and team reviews.</li><li>Research implementation options and communicate progress.</li></ul><h3>Requirements</h3><ul><li>Current Computer Science or Information Technology student.</li><li>Foundational JavaScript, web development and Git knowledge.</li><li>Strong communication and collaboration skills.</li></ul></section><aside className="card opportunity-facts"><h3>Posting information</h3><dl><div><dt>Applications</dt><dd>{posting.applications}</dd></div><div><dt>Available positions</dt><dd>{posting.openings}</dd></div><div><dt>Deadline</dt><dd>{posting.deadline}</dd></div><div><dt>Status</dt><dd>{postingStatus}</dd></div></dl><Link className="button primary full-button" to={`/company/postings/${posting.id}/edit`}><Pencil size={15}/> Edit posting</Link>{postingStatus==="Active"&&<button className="button secondary full-button" onClick={()=>setPostingStatus("Closed")}>Close posting</button>}</aside></div></div>;
}

export function CompanyApplicationsPage() {
  const { applications } = useDemoState();
  const [status, setStatus] = useState("All statuses");
  const companyApplications = applications.filter((item) => item.company === "mPharma Ghana" && (status === "All statuses" || item.status === status));
  return <div className="page-stack"><section className="page-intro"><div><h2>Student applications</h2><p>Review candidates and make application decisions for your internship postings.</p></div><button className="button secondary"><Download size={16}/> Export</button></section><div className="filter-bar"><label className="search-field"><Search size={17}/><input aria-label="Search applicants or positions" placeholder="Search applicants or positions..."/></label><select aria-label="Opportunity"><option>All opportunities</option><option>Software Engineering Intern</option><option>Data Analytics Intern</option></select><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Status"><option>All statuses</option><option>Submitted</option><option>Under Review</option><option>Accepted</option><option>Rejected</option></select></div><section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Student applications for company review</caption><thead><tr><th scope="col">Applicant</th><th scope="col">Opportunity</th><th scope="col">Applied</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead><tbody>{companyApplications.map((application) => <tr key={application.id}><td><span className="candidate"><i>{application.student.split(" ").map((name) => name[0]).join("")}</i><strong>{application.student}</strong></span><small>{application.programme}</small></td><td>{application.position}</td><td>{application.appliedOn}</td><td><Status>{application.status}</Status></td><td><Link className="table-action" to={`/company/applications/${application.id}`}>Review <ArrowRight size={14}/></Link></td></tr>)}</tbody></table></div></section></div>;
}

type ConfirmAction = { title: string; copy: string; label: string; tone?: "primary" | "danger"; action: () => void };

export function CompanyApplicationDetails() {
  const { id } = useParams();
  const { applications, placements, updateApplication, createPlacement } = useDemoState();
  const application = applications.find((item) => item.id === id);
  const [confirm, setConfirm] = useState<ConfirmAction | null>(null);
  const [showSchedule, setShowSchedule] = useState(false);
  const [showPlacement, setShowPlacement] = useState(false);
  if (!application) return <EmptyState title="Application not found" copy="Return to the application list and choose an available record."/>;
  const placementExists = placements.some((item) => item.applicationId === application.id);
  const accept = () => updateApplication(application.id, { status: "Accepted", updatedOn: "10 Jun 2026" });
  const reject = () => updateApplication(application.id, { status: "Rejected", updatedOn: "10 Jun 2026" });
  const schedule = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConfirm({ title: "Schedule this interview?", copy: "The student will see the date, time and meeting details in their interview workspace.", label: "Schedule interview", action: () => { updateApplication(application.id, { interview: { date: "14 Jun 2026", time: "10:00 AM", location: "mPharma Office, East Legon", status: "Scheduled", outcome: "Pending" } }); setShowSchedule(false); } });
  };
  const markPassed = () => setConfirm({ title: "Record a passed outcome?", copy: "This enables—but does not automatically create—the formal placement action.", label: "Record as passed", action: () => updateApplication(application.id, { interview: { ...application.interview!, status: "Completed", outcome: "Passed" } }) });
  const placement = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConfirm({ title: "Create formal placement?", copy: "This is a separate, explicit action. The confirmed placement will become visible to the student.", label: "Create placement", action: () => { createPlacement({ id: `place-${Date.now()}`, applicationId: application.id, student: application.student, company: application.company, position: application.position, startDate: "03 Aug 2026", endDate: "30 Nov 2026", status: "Confirmed", instructions: "Report to the People Operations desk at 8:30 AM with a valid student ID." }); setShowPlacement(false); } });
  };
  return <div className="page-stack workflow-page"><div className="breadcrumb"><Link to="/company/applications"><ArrowLeft size={14}/> Applications</Link><ChevronRight size={13}/><span>{application.student}</span></div><section className="card application-detail-hero"><div><span>CANDIDATE APPLICATION</span><h2>{application.student}</h2><p>{application.programme} · {application.position}</p></div><Status>{application.status}</Status></section>
    <div className="workflow-two-column"><section className="card detail-list"><h3>Candidate details</h3><dl><div><dt>Full name</dt><dd>{application.student}</dd></div><div><dt>Programme</dt><dd>{application.programme}</dd></div><div><dt>Date applied</dt><dd>{application.appliedOn}</dd></div><div><dt>Opportunity</dt><dd>{application.position}</dd></div></dl><h3>Application statement</h3><p className="detail-copy">I am interested in applying my software development knowledge to practical healthcare challenges while learning from an experienced product and engineering team.</p><button className="document-row"><FileText size={18}/><span><strong>{application.student.replace(" ", "_")}_CV.pdf</strong><small>PDF document · 1.1 MB</small></span><Download size={16}/></button></section>
      <aside className="card workflow-control-panel"><h3>Recruitment workflow</h3><p>Complete each stage separately. A placement is never created automatically.</p>
        {(application.status === "Submitted" || application.status === "Under Review") && <div className="decision-actions"><button className="button primary" onClick={() => setConfirm({ title: "Accept this application?", copy: "Acceptance enables interview scheduling. It does not create a formal placement.", label: "Accept application", action: accept })}><Check size={16}/> Accept</button><button className="button danger" onClick={() => setConfirm({ title: "Reject this application?", copy: "The student will see the rejected status in their application workspace.", label: "Reject application", tone: "danger", action: reject })}><X size={16}/> Reject</button></div>}
        {application.status === "Rejected" && <div className="workflow-stage muted"><CircleAlert size={18}/><span><strong>Application rejected</strong><small>No further recruitment actions are available.</small></span></div>}
        {application.status === "Accepted" && !application.interview && <div className="workflow-stage"><CalendarDays size={18}/><span><strong>Application accepted</strong><small>Schedule an interview as the next separate step.</small></span><button className="button primary" onClick={() => setShowSchedule(true)}>Schedule interview</button></div>}
        {application.interview && <div className="workflow-stage"><CalendarDays size={18}/><span><strong>Interview {application.interview.status.toLowerCase()}</strong><small>{application.interview.date} · {application.interview.time}<br/>{application.interview.location}</small></span>{application.interview.outcome === "Pending" && <div className="outcome-actions"><button className="button primary" onClick={markPassed}>Passed</button><button className="button secondary" onClick={() => updateApplication(application.id, { interview: { ...application.interview!, status: "Completed", outcome: "Not Passed" } })}>Not passed</button></div>}{application.interview.outcome && application.interview.outcome !== "Pending" && <Status>{application.interview.outcome}</Status>}</div>}
        {application.interview?.outcome === "Passed" && !placementExists && <div className="workflow-stage placement-ready"><BriefcaseBusiness size={18}/><span><strong>Eligible for formal placement</strong><small>Passing the interview has enabled this action. Confirm dates before creation.</small></span><button className="button primary" onClick={() => setShowPlacement(true)}>Create formal placement</button></div>}
        {placementExists && <div className="workflow-stage success"><CheckCircle2 size={18}/><span><strong>Formal placement created</strong><small>The student can now view confirmed placement details.</small></span></div>}
      </aside>
    </div>
    {showSchedule && <section className="card inline-workflow-form"><div className="section-header"><div><span>NEXT STEP</span><h2>Schedule interview</h2></div><button onClick={() => setShowSchedule(false)} aria-label="Close interview scheduling form"><X size={18}/></button></div><form onSubmit={schedule}><div className="form-row"><label>Interview date<input required type="date" defaultValue="2026-06-14"/></label><label>Time<input required type="time" defaultValue="10:00"/></label></div><label>Location or meeting details<input required defaultValue="mPharma Office, East Legon"/></label><div className="workflow-actions"><button type="button" className="button secondary" onClick={() => setShowSchedule(false)}>Cancel</button><button className="button primary">Continue</button></div></form></section>}
    {showPlacement && <section className="card inline-workflow-form"><div className="section-header"><div><span>FORMAL PLACEMENT</span><h2>Create placement</h2></div><button onClick={() => setShowPlacement(false)} aria-label="Close placement form"><X size={18}/></button></div><div className="information-note"><Info size={18}/><p>This action is separate from application acceptance and the interview outcome.</p></div><form onSubmit={placement}><div className="form-row"><label>Start date<input required type="date" defaultValue="2026-08-03"/></label><label>End date<input required type="date" defaultValue="2026-11-30"/></label></div><label>Placement instructions<textarea required rows={4} defaultValue="Report to the People Operations desk at 8:30 AM with a valid student ID."/></label><div className="workflow-actions"><button type="button" className="button secondary" onClick={() => setShowPlacement(false)}>Cancel</button><button className="button primary">Review and create</button></div></form></section>}
    {confirm && <ConfirmDialog title={confirm.title} copy={confirm.copy} confirmLabel={confirm.label} tone={confirm.tone} onClose={() => setConfirm(null)} onConfirm={() => { confirm.action(); setConfirm(null); }}/>}
  </div>;
}

export function CompanyInterviewsPage() {
  const { applications } = useDemoState();
  const interviews = applications.filter((item) => item.company === "mPharma Ghana" && item.interview);
  return <div className="page-stack"><section className="page-intro"><div><h2>Interviews</h2><p>Manage schedules and record outcomes for accepted applicants.</p></div></section>{interviews.length ? <section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Scheduled company interviews and outcomes</caption><thead><tr><th scope="col">Student</th><th scope="col">Position</th><th scope="col">Schedule</th><th scope="col">Interview status</th><th scope="col">Outcome</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead><tbody>{interviews.map((item) => <tr key={item.id}><td><strong>{item.student}</strong><span>{item.programme}</span></td><td>{item.position}</td><td>{item.interview!.date}<span>{item.interview!.time}</span></td><td><Status>{item.interview!.status}</Status></td><td><Status>{item.interview!.outcome || "Pending"}</Status></td><td><Link className="table-action" to={`/company/applications/${item.id}`}>Manage <ArrowRight size={14}/></Link></td></tr>)}</tbody></table></div></section> : <EmptyState icon={CalendarDays} title="No interviews scheduled" copy="Accept an application, then schedule its interview from the application details screen."/>}</div>;
}

export function CompanyPlacementsPage() {
  const { placements } = useDemoState();
  const companyPlacements = placements.filter((item) => item.company === "mPharma Ghana");
  return <div className="page-stack"><section className="page-intro"><div><h2>Formal placements</h2><p>Confirmed placements explicitly created after successful interviews.</p></div></section>{companyPlacements.length ? <section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Formal student placements</caption><thead><tr><th scope="col">Student</th><th scope="col">Position</th><th scope="col">Placement dates</th><th scope="col">Status</th></tr></thead><tbody>{companyPlacements.map((item) => <tr key={item.id}><td><strong>{item.student}</strong></td><td>{item.position}</td><td>{item.startDate} – {item.endDate}</td><td><Status>{item.status}</Status></td></tr>)}</tbody></table></div></section> : <EmptyState icon={BriefcaseBusiness} title="No formal placements created" copy="A placement action becomes available only after an accepted applicant completes an interview with a Passed outcome."/>}</div>;
}

export function SupervisorDashboardPage() {
  const { applications, placements, companyStatus, reports } = useDemoState();
  return <div className="page-stack"><section className="welcome-row"><div><span className="eyebrow">UNIVERSITY SUPERVISOR</span><h2>Programme oversight</h2><p>Monitor registrations, placements and reporting for the 2026 attachment cycle.</p></div><Link className="button primary" to="/supervisor/reports"><Plus size={16}/> Prepare report</Link></section><section className="metrics-grid four"><article className="metric-card"><span className="metric-icon"><Building2 size={20}/></span><div className="metric-meta"><span>Registered Companies</span><strong>74</strong><small>Across 12 industries</small></div></article><article className="metric-card"><span className="metric-icon tone-amber"><Clock3 size={20}/></span><div className="metric-meta"><span>Pending Registrations</span><strong>{companyStatus === "Pending Review" ? "9" : "8"}</strong><small>Awaiting supervisor action</small></div></article><article className="metric-card"><span className="metric-icon tone-green"><ShieldCheck size={20}/></span><div className="metric-meta"><span>Confirmed Companies</span><strong>{companyStatus === "Confirmed" ? "66" : "65"}</strong><small>Eligible to host students</small></div></article><article className="metric-card"><span className="metric-icon tone-blue"><GraduationCap size={20}/></span><div className="metric-meta"><span>Total Students</span><strong>396</strong><small>{placements.length + 312} formally placed</small></div></article></section><div className="workflow-two-column"><section className="card supervisor-overview"><div className="section-header"><div><span>PLACEMENT STATISTICS</span><h2>Programme progress</h2></div></div>{[["Registered students",396,100],["Students with applications",354,89],["Formal placements",312 + placements.length,79],["Placement records complete",284,72]].map(([label, value, width]) => <div className="stat-progress" key={String(label)}><span><strong>{label}</strong><b>{value}</b></span><i role="progressbar" aria-label={String(label)} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Number(width)}><em style={{ width: `${width}%` }}/></i></div>)}</section><aside className="card recent-supervisor-activity"><div className="section-header"><div><span>RECENT ACTIVITY</span><h2>Programme updates</h2></div></div><div><span><Building2 size={16}/></span><p><strong>New company registration</strong><small>Kasapreko PLC · 34 minutes ago</small></p></div><div><span><BriefcaseBusiness size={16}/></span><p><strong>Formal placement created</strong><small>{applications[0].student} · Today</small></p></div><div><span><FileCheck2 size={16}/></span><p><strong>Report submitted</strong><small>{reports[0].title}</small></p></div></aside></div></div>;
}

export function SupervisorCompaniesPage() {
  const { companyStatus, setCompanyStatus } = useDemoState();
  const [selected, setSelected] = useState(false);
  const [confirm, setConfirm] = useState<ConfirmAction | null>(null);
  return <div className="page-stack"><section className="page-intro"><div><h2>Company registrations</h2><p>Review submitted company information and confirm or reject registrations.</p></div></section>{!selected ? <><div className="filter-bar"><label className="search-field"><Search size={17}/><input aria-label="Search company registrations" placeholder="Search company registrations..."/></label><select aria-label="Registration status"><option>Pending review</option><option>Confirmed</option><option>Rejected</option></select></div><section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Company registration submissions</caption><thead><tr><th scope="col">Company</th><th scope="col">Industry</th><th scope="col">Location</th><th scope="col">Submitted</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead><tbody><tr><td><strong>Kasapreko PLC</strong><span>REG-2026-084</span></td><td>Manufacturing</td><td>Spintex, Accra</td><td>08 Jun 2026</td><td><Status>{companyStatus}</Status></td><td><button className="table-action" onClick={() => setSelected(true)}>Review <ArrowRight size={14}/></button></td></tr><tr><td><strong>Blossom Academy</strong><span>REG-2026-079</span></td><td>Education technology</td><td>East Legon, Accra</td><td>05 Jun 2026</td><td><Status>Pending Review</Status></td><td><button className="table-action">Review <ArrowRight size={14}/></button></td></tr></tbody></table></div></section></> : <><div className="breadcrumb"><button onClick={() => setSelected(false)}><ArrowLeft size={14}/> Company registrations</button><ChevronRight size={13}/><span>Kasapreko PLC</span></div><section className="card application-detail-hero"><div><span>REGISTRATION REG-2026-084</span><h2>Kasapreko PLC</h2><p>Submitted 08 Jun 2026</p></div><Status>{companyStatus}</Status></section><div className="workflow-two-column"><section className="card detail-list"><h3>Company information</h3><dl><div><dt>Industry</dt><dd>Food and beverage manufacturing</dd></div><div><dt>Location</dt><dd>Spintex Road, Accra</dd></div><div><dt>Contact person</dt><dd>Adwoa Nyarko</dd></div><div><dt>Email</dt><dd>careers@kasapreko.com</dd></div><div><dt>Website</dt><dd>www.kasapreko.com</dd></div><div><dt>Registration number</dt><dd>CS1234562020</dd></div></dl><h3>Company description</h3><p className="detail-copy">A Ghanaian beverage manufacturing company with structured graduate development and industrial attachment programmes.</p><h3>Submitted document</h3><button className="document-row"><FileText size={18}/><span><strong>Company_Registration_Certificate.pdf</strong><small>Verified PDF · 2.4 MB</small></span><Eye size={16}/></button></section><aside className="card workflow-control-panel"><h3>Registration decision</h3><p>Confirm only after reviewing the submitted company information and supporting registration document.</p>{companyStatus === "Pending Review" ? <div className="decision-actions vertical"><button className="button primary" onClick={() => setConfirm({ title: "Confirm company registration?", copy: "The company will be marked as confirmed and can publish verified internship opportunities.", label: "Confirm registration", action: () => setCompanyStatus("Confirmed") })}><Check size={16}/> Confirm registration</button><button className="button danger" onClick={() => setConfirm({ title: "Reject company registration?", copy: "The company will be marked as rejected and cannot publish verified opportunities.", label: "Reject registration", tone: "danger", action: () => setCompanyStatus("Rejected") })}><X size={16}/> Reject registration</button></div> : <div className={`workflow-stage ${companyStatus === "Confirmed" ? "success" : "muted"}`}><ShieldCheck size={18}/><span><strong>Registration {companyStatus.toLowerCase()}</strong><small>Decision recorded by University Supervisor.</small></span></div>}</aside></div></>}{confirm && <ConfirmDialog title={confirm.title} copy={confirm.copy} confirmLabel={confirm.label} tone={confirm.tone} onClose={() => setConfirm(null)} onConfirm={() => { confirm.action(); setConfirm(null); }}/>}</div>;
}

export function SupervisorPlacementsPage() {
  const { placements } = useDemoState();
  const rows = [{ student: "Akosua Mensah", company: "Hubtel Ghana", position: "Product Design Intern", dates: "03 Jun – 30 Aug 2026", status: "Confirmed" }, { student: "Kwame Asante", company: "GCB Bank", position: "IT Operations Intern", dates: "10 Jun – 06 Sep 2026", status: "Confirmed" }, ...placements.map((item) => ({ student: item.student, company: item.company, position: item.position, dates: `${item.startDate} – ${item.endDate}`, status: item.status }))];
  return <div className="page-stack"><section className="page-intro"><div><h2>Student and placement overview</h2><p>Monitor formal placement records. This interface does not approve placements.</p></div><div className="read-only-chip"><Eye size={15}/> Monitoring only</div></section><div className="filter-bar"><label className="search-field"><Search size={17}/><input aria-label="Search students, companies or positions" placeholder="Search students, companies or positions..."/></label><button className="button secondary"><Filter size={16}/> Filters</button></div><section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Student and placement monitoring records</caption><thead><tr><th scope="col">Student</th><th scope="col">Company</th><th scope="col">Position</th><th scope="col">Placement dates</th><th scope="col">Status</th></tr></thead><tbody>{rows.map((row) => <tr key={`${row.student}-${row.company}`}><td><strong>{row.student}</strong><span>BSc Computer Science</span></td><td>{row.company}</td><td>{row.position}</td><td>{row.dates}</td><td><Status>{row.status}</Status></td></tr>)}</tbody></table></div></section></div>;
}

export function SupervisorReportsPage() {
  const { reports, saveReport } = useDemoState();
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("June 2026 Internship Programme Progress Report");
  const [summary, setSummary] = useState("This report summarises student participation, confirmed host companies, formal placements and outstanding actions for the June–August 2026 attachment cycle.");
  const [preview, setPreview] = useState(false);
  const save = (status: DemoReport["status"]) => {
    saveReport({ id: `report-${Date.now()}`, title, period: "June 2026", preparedBy: "Dr. Emmanuel Owusu", submittedOn: status === "Submitted" ? "10 Jun 2026" : undefined, status, summary });
    setCreating(false); setPreview(false);
  };
  if (creating) return <div className="page-stack narrow-workflow"><div className="breadcrumb"><button onClick={() => setCreating(false)}><ArrowLeft size={14}/> Reports</button><ChevronRight size={13}/><span>Create report</span></div><section className="card report-editor"><div className="workflow-heading"><span>UNIVERSITY REPORT</span><h2>Prepare programme report</h2><p>Draft, preview and submit a report for administrator viewing.</p></div>{preview ? <div className="report-preview"><header><span>UGIA · UNIVERSITY REPORT</span><h2>{title}</h2><p>Reporting period: June 2026</p></header><section><h3>Executive summary</h3><p>{summary}</p><div className="report-stat-grid"><div><strong>396</strong><span>Registered students</span></div><div><strong>74</strong><span>Host companies</span></div><div><strong>79%</strong><span>Placement rate</span></div></div><h3>Programme observations</h3><p>Technology, financial services and health organisations account for the largest share of current placements. Eight company registrations remain pending review.</p></section><footer>Prepared by Dr. Emmanuel Owusu · University Supervisor</footer></div> : <form><label>Report title<input value={title} onChange={(event) => setTitle(event.target.value)}/></label><label>Reporting period<select><option>June 2026</option><option>May 2026</option></select></label><label>Executive summary<textarea rows={8} value={summary} onChange={(event) => setSummary(event.target.value)}/></label><div className="information-note"><Info size={18}/><p>Submitted reports become read-only and are visible to University Administrators.</p></div></form>}<div className="workflow-actions"><button className="button secondary" onClick={() => save("Draft")}>Save draft</button><button className="button secondary" onClick={() => setPreview((value) => !value)}><Eye size={16}/>{preview ? "Edit report" : "Preview report"}</button><button className="button primary" onClick={() => save("Submitted")}><Send size={16}/> Submit report</button></div></section></div>;
  return <div className="page-stack"><section className="page-intro"><div><h2>Reports management</h2><p>Prepare, preview and submit programme reports for administrator viewing.</p></div><button className="button primary" onClick={() => setCreating(true)}><Plus size={16}/> Create report</button></section><section className="metrics-grid three"><article className="metric-card"><span className="metric-icon"><FileText size={20}/></span><div className="metric-meta"><span>Total reports</span><strong>{reports.length}</strong><small>All reporting periods</small></div></article><article className="metric-card"><span className="metric-icon tone-green"><Send size={20}/></span><div className="metric-meta"><span>Submitted</span><strong>{reports.filter((item) => item.status === "Submitted").length}</strong><small>Visible to administrators</small></div></article><article className="metric-card"><span className="metric-icon tone-amber"><Clock3 size={20}/></span><div className="metric-meta"><span>Drafts</span><strong>{reports.filter((item) => item.status === "Draft").length}</strong><small>Not yet submitted</small></div></article></section><section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Supervisor programme reports</caption><thead><tr><th scope="col">Report</th><th scope="col">Period</th><th scope="col">Status</th><th scope="col">Submitted</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead><tbody>{reports.map((report) => <tr key={report.id}><td><strong>{report.title}</strong><span>{report.preparedBy}</span></td><td>{report.period}</td><td><Status>{report.status}</Status></td><td>{report.submittedOn || "—"}</td><td><Link className="table-action" to={`/supervisor/reports/${report.id}`}>Open <ArrowRight size={14}/></Link></td></tr>)}</tbody></table></div></section></div>;
}

export function AdminDashboardPage() {
  const { reports } = useDemoState();
  const submitted = reports.filter((item) => item.status === "Submitted");
  return <div className="page-stack"><section className="page-intro"><div><span className="eyebrow">UNIVERSITY ADMINISTRATOR</span><h2>Submitted programme reports</h2><p>Read-only access to reports prepared and submitted by University Supervisors.</p></div><div className="read-only-chip"><Eye size={15}/> Read-only access</div></section><section className="metrics-grid three"><article className="metric-card"><span className="metric-icon"><FileCheck2 size={20}/></span><div className="metric-meta"><span>Submitted Reports</span><strong>{submitted.length}</strong><small>Available to view</small></div></article><article className="metric-card"><span className="metric-icon tone-blue"><CalendarDays size={20}/></span><div className="metric-meta"><span>Reporting Periods</span><strong>2</strong><small>May–June 2026</small></div></article><article className="metric-card"><span className="metric-icon tone-green"><Clock3 size={20}/></span><div className="metric-meta"><span>Recent Submissions</span><strong>{submitted.filter((item) => item.submittedOn === "10 Jun 2026").length || 1}</strong><small>In the last 7 days</small></div></article></section><section className="card admin-recent"><div className="section-header"><div><span>RECENT SUBMISSIONS</span><h2>Latest supervisor reports</h2></div><Link to="/admin/reports">View all reports <ArrowRight size={14}/></Link></div>{submitted.slice(0, 3).map((report) => <article key={report.id}><span><FileText size={19}/></span><div><strong>{report.title}</strong><p>{report.preparedBy} · {report.period}</p></div><time>{report.submittedOn}</time><Link to={`/admin/reports/${report.id}`} aria-label={`Open ${report.title}`}><ChevronRight size={17}/></Link></article>)}</section></div>;
}

export function AdminReportsPage() {
  const { reports } = useDemoState();
  const [query, setQuery] = useState("");
  const submitted = useMemo(() => reports.filter((item) => item.status === "Submitted" && item.title.toLowerCase().includes(query.toLowerCase())), [reports, query]);
  return <div className="page-stack"><section className="page-intro"><div><h2>Submitted reports</h2><p>Open and read reports submitted by University Supervisors.</p></div><div className="read-only-chip"><Eye size={15}/> Read-only</div></section><div className="filter-bar"><label className="search-field"><Search size={17}/><input aria-label="Search submitted reports" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search submitted reports..."/></label><select aria-label="Reporting period"><option>All reporting periods</option><option>June 2026</option><option>May 2026</option></select></div><section className="card workflow-table-card"><div className="responsive-table" tabIndex={0} role="region" aria-label="Scrollable data table"><table><caption className="sr-only">Submitted programme reports available to administrators</caption><thead><tr><th scope="col">Report title</th><th scope="col">Prepared by</th><th scope="col">Reporting period</th><th scope="col">Submitted</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead><tbody>{submitted.map((report) => <tr key={report.id}><td><strong>{report.title}</strong></td><td>{report.preparedBy}</td><td>{report.period}</td><td>{report.submittedOn}</td><td><Link className="table-action" to={`/admin/reports/${report.id}`}><Eye size={14}/> View</Link></td></tr>)}</tbody></table></div></section></div>;
}

export function ReportDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const { reports } = useDemoState();
  const report = reports.find((item) => item.id === id);
  const admin = location.pathname.startsWith("/admin/");
  if (!report) return <EmptyState title="Report not found" copy="This report is not available in the current demonstration state."/>;
  return <div className="page-stack workflow-page narrow-workflow"><div className="breadcrumb"><Link to={admin ? "/admin/reports" : "/supervisor/reports"}><ArrowLeft size={14}/> {admin ? "Submitted reports" : "Reports management"}</Link><ChevronRight size={13}/><span>Report details</span></div><section className="card report-preview standalone"><div className="report-toolbar"><Status>{report.status}</Status>{admin && <div className="read-only-chip"><Eye size={14}/> Read-only</div>}<button className="button secondary"><Download size={15}/> Export PDF</button></div><header><span>UGIA · UNIVERSITY REPORT</span><h2>{report.title}</h2><p>Reporting period: {report.period}</p></header><section><h3>Executive summary</h3><p>{report.summary}</p><div className="report-stat-grid"><div><strong>396</strong><span>Registered students</span></div><div><strong>74</strong><span>Host companies</span></div><div><strong>79%</strong><span>Placement rate</span></div></div><h3>Programme observations</h3><p>Participation remains strong across Computer Science and Information Technology programmes. Technology, financial services and health organisations account for most confirmed placements.</p><h3>Recommended actions</h3><ul><li>Complete the review of outstanding company registration submissions.</li><li>Continue monitoring students without formal placement records.</li><li>Expand host-company participation outside the Greater Accra Region.</li></ul></section><footer>Prepared by {report.preparedBy}{report.submittedOn && ` · Submitted ${report.submittedOn}`}</footer></section></div>;
}
