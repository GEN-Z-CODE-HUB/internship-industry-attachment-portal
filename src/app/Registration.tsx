import { FormEvent, ReactNode, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  GraduationCap,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Upload,
  UserCog,
} from "lucide-react";
import { Link, useNavigate } from "react-router";

type Step = { label: string; status?: "complete" | "current" };

function RegistrationShell({ children, title, description, steps }: { children: ReactNode; title: string; description: string; steps?: Step[] }) {
  return (
    <main className="registration-page">
      <header className="registration-header">
        <Link className="registration-brand" to="/">
          <span><GraduationCap size={24} /></span>
          <div><strong>UGIA</strong><small>Internship Management Portal</small></div>
        </Link>
        <p>University of Ghana</p>
      </header>
      <div className="registration-layout">
        <aside className="registration-context">
          <span className="eyebrow">SECURE ACCOUNT ACCESS</span>
          <h1>{title}</h1>
          <p>{description}</p>
          {steps && (
            <ol className="registration-steps" aria-label="Registration progress">
              {steps.map((step, index) => (
                <li key={step.label} className={step.status || ""} aria-current={step.status === "current" ? "step" : undefined}>
                  <span>{step.status === "complete" ? <Check size={16} /> : index + 1}</span>
                  {step.label}
                </li>
              ))}
            </ol>
          )}
          <div className="prototype-note"><CircleAlert size={18} /><p><strong>Prototype experience</strong> Verification, invitation validation, MFA and approval actions on these screens are simulated. No production identity service or university record system is connected.</p></div>
        </aside>
        <section className="registration-content">{children}</section>
      </div>
    </main>
  );
}

function PasswordFields({ prefix, password, confirmation, onPassword, onConfirmation }: { prefix: string; password: string; confirmation: string; onPassword: (value: string) => void; onConfirmation: (value: string) => void }) {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <label htmlFor={`${prefix}-password`}>Password
        <span className="password-control"><input id={`${prefix}-password`} required minLength={10} type={visible ? "text" : "password"} autoComplete="new-password" value={password} onChange={(event) => onPassword(event.target.value)} /><button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible((value) => !value)}>{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button></span>
        <small>Use at least 10 characters, including a number and a symbol.</small>
      </label>
      <label htmlFor={`${prefix}-confirm`}>Confirm password
        <input id={`${prefix}-confirm`} required type={visible ? "text" : "password"} autoComplete="new-password" value={confirmation} onChange={(event) => onConfirmation(event.target.value)} />
      </label>
    </>
  );
}

function StatusRow({ icon: Icon, title, copy, tone = "pending" }: { icon: React.ElementType; title: string; copy: string; tone?: "pending" | "success" | "attention" | "neutral" }) {
  return <div className={`registration-status-row ${tone}`}><span><Icon size={20} /></span><div><strong>{title}</strong><p>{copy}</p></div></div>;
}

export function RegistrationLanding() {
  const options = [
    { title: "Student Registration", copy: "Create an account with your student ID and institutional email, then complete student identity verification.", icon: GraduationCap, to: "/register/student", action: "Start student registration" },
    { title: "Company Representative Registration", copy: "Create your representative account first, then complete and submit your company profile when ready.", icon: BriefcaseBusiness, to: "/register/company", action: "Register as a representative" },
    { title: "University Supervisor Invitation", copy: "Supervisors receive an invitation through an authorised university provisioning process. Public self-registration is not available.", icon: ShieldCheck, to: "/register/supervisor", action: "Accept supervisor invitation" },
    { title: "University Administrator Invitation", copy: "Administrators receive a secure invitation with an explicitly assigned read-only reporting scope.", icon: UserCog, to: "/register/administrator", action: "Accept administrator invitation" },
  ];
  return (
    <RegistrationShell title="Create Your UGIA Account" description="How you obtain access depends on your relationship with the University of Ghana. Select the option that applies to you; institutional staff access remains invitation-only.">
      <div className="registration-card registration-landing-card">
        <div className="registration-card-heading"><span><KeyRound size={22} /></span><div><h2>Choose your access pathway</h2><p>UGIA supports exactly four user categories. Roles are assigned by the registration or provisioning process and cannot be selected after account creation.</p></div></div>
        <div className="registration-option-grid">
          {options.map(({ title, copy, icon: Icon, to, action }) => <article key={title}><span><Icon size={24} /></span><h3>{title}</h3><p>{copy}</p><Link className="button secondary" to={to}>{action}<ArrowRight size={17} /></Link></article>)}
        </div>
        <div className="registration-signin-prompt">Already have an account? <Link to="/">Sign in to UGIA</Link></div>
      </div>
    </RegistrationShell>
  );
}

export function StudentRegistration() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showAttention, setShowAttention] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const steps = ["Student information", "Verify identity", "Account confirmation"].map((label, index) => ({ label, status: index + 1 < step ? "complete" as const : index + 1 === step ? "current" as const : undefined }));
  const submitDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== confirmation) return setError("The passwords do not match. Re-enter the confirmation password.");
    setError(""); setStep(2);
  };
  return (
    <RegistrationShell title="Student registration" description="Create a student account using your University of Ghana identity details. Your role is assigned automatically as Student." steps={steps}>
      <div className="registration-card">
        {step === 1 && <>
          <div className="registration-card-heading"><span><GraduationCap size={22} /></span><div><h2>Student information</h2><p>Enter your identity details exactly as they appear in university records.</p></div></div>
          {error && <div className="inline-error" role="alert"><CircleAlert size={18} />{error}</div>}
          <form onSubmit={submitDetails}>
            <label>Full name<input required autoComplete="name" placeholder="Enter your full name" /></label>
            <label>University of Ghana student ID<input required autoComplete="off" placeholder="Enter the student ID issued to you" /><small>No ID format is assumed. The ID must be checked against authorised student records when integration is available.</small></label>
            <label>University institutional email address<input required type="email" autoComplete="email" placeholder="Enter your university-issued email address" /><small>Accepted institutional domains are configurable and are not hardcoded in this prototype.</small></label>
            <PasswordFields prefix="student" password={password} confirmation={confirmation} onPassword={setPassword} onConfirmation={setConfirmation} />
            <label className="consent-control"><input required type="checkbox" /> <span>I understand that creating an account does not by itself prove current university enrolment.</span></label>
            <div className="registration-actions"><Link className="button secondary" to="/register">Back</Link><button className="button primary">Continue to verification<ArrowRight size={17} /></button></div>
          </form>
        </>}
        {step === 2 && <>
          <div className="registration-card-heading"><span><Mail size={22} /></span><div><h2>Verify your institutional email</h2><p>Enter the one-time code shown for this prototype flow.</p></div></div>
          <StatusRow icon={Clock3} title="Email Pending" copy="The institutional email one-time-code check has not yet been completed." />
          <StatusRow icon={Clock3} title="Student ID Pending" copy="Student-record verification begins separately after the email check." tone="neutral" />
          <div className="verification-code-demo"><span>Prototype verification code</span><strong>240681</strong></div>
          <form onSubmit={(event) => { event.preventDefault(); setStep(3); }}>
            <label>One-time verification code<input required inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="6-digit code" /></label>
            <div className="information-note"><ShieldCheck size={19} /><p>Email verification and student-record validation are separate checks. If an authorised record integration is unavailable, a controlled manual review may be required.</p></div>
            <div className="registration-actions"><button type="button" className="button secondary" onClick={() => setStep(1)}>Back</button><button className="button primary">Verify code<ArrowRight size={17} /></button></div>
          </form>
        </>}
        {step === 3 && <>
          <div className="registration-card-heading"><span><FileCheck2 size={22} /></span><div><h2>Student verification status</h2><p>Your account is activated only after all required checks are complete.</p></div></div>
          {showAttention ? <>
            <StatusRow icon={CheckCircle2} title="Verified — Email" copy="The institutional email verification step is complete." tone="success" />
            <StatusRow icon={CircleAlert} title="Requires Attention — Student ID" copy="Automated student-record verification was unavailable. An authorised university reviewer must complete a controlled manual check." tone="attention" />
            <div className="registration-actions"><button className="button secondary" onClick={() => setShowAttention(false)}>Return to successful example</button></div>
          </> : <>
            <StatusRow icon={CheckCircle2} title="Verified — Email" copy="The institutional email verification step is complete." tone="success" />
            <StatusRow icon={CheckCircle2} title="Verified — Student ID" copy="Prototype confirmation only. No live student-record system was queried." tone="success" />
            <div className="auth-alert info" role="status"><CheckCircle2 size={20} /><div><strong>Student account ready</strong><p>Your prototype registration is complete.</p></div></div>
            <div className="registration-actions split"><button className="button tertiary" onClick={() => setShowAttention(true)}>View requires-attention example</button><button className="button primary" onClick={() => navigate("/dashboard")}>Continue to Student Dashboard<ArrowRight size={17} /></button></div>
          </>}
        </>}
      </div>
    </RegistrationShell>
  );
}

type CompanyProfile = {
  companyName: string; registrationNumber: string; industry: string; address: string;
  companyEmail: string; telephone: string; website: string; description: string;
};

const emptyCompanyProfile: CompanyProfile = { companyName: "", registrationNumber: "", industry: "", address: "", companyEmail: "", telephone: "", website: "", description: "" };

function loadCompanyProfile() {
  try { return { ...emptyCompanyProfile, ...JSON.parse(localStorage.getItem("ugia-company-profile-draft") || "{}") }; }
  catch { return emptyCompanyProfile; }
}

export function CompanyRegistration() {
  const navigate = useNavigate();
  const [stage, setStage] = useState(1);
  const [accountStep, setAccountStep] = useState<"details" | "verify">("details");
  const [profileStep, setProfileStep] = useState<"edit" | "review">("edit");
  const [verification, setVerification] = useState<"Incomplete" | "Pending Review" | "Changes Requested" | "Approved" | "Rejected">("Pending Review");
  const [profile, setProfile] = useState<CompanyProfile>(loadCompanyProfile);
  const [documentName, setDocumentName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const steps = ["Representative account", "Company profile", "Company verification"].map((label, index) => ({ label, status: index + 1 < stage ? "complete" as const : index + 1 === stage ? "current" as const : undefined }));
  const update = (key: keyof CompanyProfile, value: string) => setProfile((current) => ({ ...current, [key]: value }));
  const saveDraft = () => {
    localStorage.setItem("ugia-company-profile-draft", JSON.stringify(profile));
    setError("Draft saved locally on this browser. Passwords and uploaded files are not stored.");
  };
  const accountSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== confirmation) return setError("The passwords do not match.");
    setError(""); setAccountStep("verify");
  };
  const profileComplete = useMemo(() => Object.entries(profile).filter(([key]) => key !== "website").every(([, value]) => value.trim()), [profile]);
  return (
    <RegistrationShell title="Company Representative registration" description="Create your representative account first. You can then save and return to the company profile before submitting it for supervisor review." steps={steps}>
      <div className="registration-card">
        {stage === 1 && accountStep === "details" && <>
          <div className="registration-card-heading"><span><BriefcaseBusiness size={22} /></span><div><h2>Create representative account</h2><p>Email verification creates account access; it does not approve the company.</p></div></div>
          {error && <div className="inline-error" role="alert"><CircleAlert size={18} />{error}</div>}
          <form onSubmit={accountSubmit}>
            <label>Full name<input required autoComplete="name" /></label>
            <label>Official work email address<input required type="email" autoComplete="email" /><small>Use an address associated with your organisation where possible.</small></label>
            <label>Phone number<input required type="tel" autoComplete="tel" /></label>
            <PasswordFields prefix="company" password={password} confirmation={confirmation} onPassword={setPassword} onConfirmation={setConfirmation} />
            <div className="registration-actions"><Link className="button secondary" to="/register">Back</Link><button className="button primary">Continue to email verification<ArrowRight size={17} /></button></div>
          </form>
        </>}
        {stage === 1 && accountStep === "verify" && <>
          <div className="registration-card-heading"><span><Mail size={22} /></span><div><h2>Verify your work email</h2><p>This check verifies access to the representative email address only. It does not approve the company.</p></div></div>
          <StatusRow icon={Clock3} title="Email Pending" copy="Enter the prototype code to complete the representative email check." />
          <div className="verification-code-demo"><span>Prototype verification code</span><strong>731905</strong></div>
          <form onSubmit={(event) => { event.preventDefault(); setStage(2); }}>
            <label>One-time verification code<input required inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="6-digit code" /></label>
            <div className="information-note"><ShieldCheck size={19} /><p>This prototype does not send email. Completing this simulated check creates onboarding access, while company verification remains a separate supervisor decision.</p></div>
            <div className="registration-actions"><button type="button" className="button secondary" onClick={() => setAccountStep("details")}>Back</button><button className="button primary">Verify email and continue<ArrowRight size={17} /></button></div>
          </form>
        </>}
        {stage === 2 && profileStep === "edit" && <>
          <div className="registration-card-heading"><span><Building2 size={22} /></span><div><h2>Complete company profile</h2><p>Save an incomplete profile and return later. Required information is needed only when submitting for review.</p></div></div>
          {error && <div className="auth-alert info" role="status"><FileCheck2 size={18} /><div><strong>Profile update</strong><p>{error}</p></div></div>}
          <div className="onboarding-progress"><span>Profile completeness</span><strong>{Math.round((Object.values(profile).filter(Boolean).length / Object.keys(profile).length) * 100)}%</strong></div>
          <form onSubmit={(event) => { event.preventDefault(); if (!profileComplete || !documentName) return setError("Complete all required fields and attach the requested supporting document before review."); setError(""); setProfileStep("review"); }}>
            <label>Registered company name<input required value={profile.companyName} onChange={(event) => update("companyName", event.target.value)} /></label>
            <div className="form-row"><label>Company registration number<input required value={profile.registrationNumber} onChange={(event) => update("registrationNumber", event.target.value)} /></label><label>Industry or business sector<input required value={profile.industry} onChange={(event) => update("industry", event.target.value)} /></label></div>
            <label>Company address<textarea required rows={3} value={profile.address} onChange={(event) => update("address", event.target.value)} /></label>
            <div className="form-row"><label>Official company email<input required type="email" value={profile.companyEmail} onChange={(event) => update("companyEmail", event.target.value)} /></label><label>Official company telephone number<input required type="tel" value={profile.telephone} onChange={(event) => update("telephone", event.target.value)} /></label></div>
            <label>Company website <span className="optional-label">(optional)</span><input type="url" value={profile.website} onChange={(event) => update("website", event.target.value)} /></label>
            <label>Company description<textarea required rows={5} value={profile.description} onChange={(event) => update("description", event.target.value)} /></label>
            <label>Supporting registration document<div className={`file-drop ${documentName ? "has-file" : ""}`}><Upload size={22} /><span>{documentName || "Choose a PDF document"}</span><small>PDF, up to 10 MB. Files are not uploaded in this prototype.</small><input required aria-label="Supporting company registration document" type="file" accept=".pdf" onChange={(event) => setDocumentName(event.target.files?.[0]?.name || "")} /></div></label>
            <div className="registration-actions split"><button type="button" className="button tertiary" onClick={() => { saveDraft(); navigate("/"); }}>Save and leave</button><button type="button" className="button secondary" onClick={saveDraft}>Save progress</button><button className="button primary">Review profile<ArrowRight size={17} /></button></div>
          </form>
        </>}
        {stage === 2 && profileStep === "review" && <>
          <div className="registration-card-heading"><span><FileCheck2 size={22} /></span><div><h2>Review company profile</h2><p>Check the information before submitting it to a University Supervisor.</p></div></div>
          <dl className="registration-review">{Object.entries(profile).filter(([, value]) => value).map(([key, value]) => <div key={key}><dt>{key.replace(/([A-Z])/g, " $1")}</dt><dd>{value}</dd></div>)}<div><dt>Supporting document</dt><dd>{documentName}</dd></div></dl>
          <div className="registration-actions"><button className="button secondary" onClick={() => setProfileStep("edit")}>Back to edit</button><button className="button primary" onClick={() => { localStorage.setItem("ugia-company-profile-draft", JSON.stringify(profile)); setStage(3); }}>Submit for verification<ArrowRight size={17} /></button></div>
        </>}
        {stage === 3 && <>
          <div className="registration-card-heading"><span><ShieldCheck size={22} /></span><div><h2>Company verification</h2><p>Email verification and company approval are separate processes.</p></div></div>
          <StatusRow icon={verification === "Approved" ? CheckCircle2 : verification === "Pending Review" || verification === "Incomplete" ? Clock3 : CircleAlert} title={verification} copy={verification === "Incomplete" ? "The company profile is still a browser-local draft and has not been submitted for review." : verification === "Pending Review" ? "Your company profile has been submitted to a University Supervisor for review." : verification === "Changes Requested" ? "Update the registration document and clarify the company address, then resubmit the profile." : verification === "Approved" ? "The company profile is approved. Permitted recruitment features are now available." : "The submission was rejected. Contact the university programme office for next steps."} tone={verification === "Approved" ? "success" : verification === "Pending Review" ? "pending" : verification === "Incomplete" ? "neutral" : "attention"} />
          {verification !== "Approved" && <div className="locked-features"><LockKeyhole size={22} /><div><strong>Recruitment features are locked</strong><p>Your company profile must be approved by the University Supervisor before you can create opportunities, manage applications, schedule interviews, record outcomes or create formal placements.</p></div></div>}
          {verification === "Changes Requested" && <div className="supervisor-feedback"><strong>Supervisor feedback</strong><p>Please provide a clearer scan of the registration certificate and confirm the official operating address.</p><button className="button primary" onClick={() => { setStage(2); setProfileStep("edit"); }}>Update and resubmit</button></div>}
          <div className="prototype-state-controls" aria-label="Prototype company status examples"><span>Prototype status examples</span>{(["Incomplete", "Pending Review", "Changes Requested", "Approved", "Rejected"] as const).map((status) => <button key={status} className={verification === status ? "selected" : ""} onClick={() => setVerification(status)}>{status}</button>)}</div>
          <div className="registration-actions">{verification === "Approved" ? <button className="button primary" onClick={() => navigate("/company/dashboard")}>Continue to Company Dashboard<ArrowRight size={17} /></button> : <button className="button secondary" onClick={() => navigate("/")}>Return to sign in</button>}</div>
        </>}
      </div>
    </RegistrationShell>
  );
}

const provisionedAccess = {
  supervisor: { title: "University Supervisor", departments: ["Department of Computer Science", "Department of Information Studies"], scope: ["Review assigned company registration submissions", "Monitor student placement records", "Prepare and submit programme reports"], dashboard: "/supervisor/dashboard" },
  administrator: { title: "University Administrator", departments: ["College of Basic and Applied Sciences"], scope: ["View submitted university reports", "Search and filter authorised reports", "Open report details in read-only mode"], dashboard: "/admin/dashboard" },
} as const;

export function InvitationOnboarding({ type }: { type: keyof typeof provisionedAccess }) {
  const navigate = useNavigate();
  const config = provisionedAccess[type];
  const [stage, setStage] = useState(1);
  const [invitationState, setInvitationState] = useState<"valid" | "expired" | "revoked">("valid");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const steps = ["Accept invitation", "Account and MFA", "Access confirmation", "Activation"].map((label, index) => ({ label, status: index + 1 < stage ? "complete" as const : index + 1 === stage ? "current" as const : undefined }));
  const invitationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (invitationState !== "valid") return;
    setStage(2);
  };
  return (
    <RegistrationShell title={`${config.title} invitation`} description={`${config.title}s cannot register publicly. This flow accepts an invitation issued through an authorised university provisioning process.`} steps={steps}>
      <div className="registration-card">
        {stage === 1 && <>
          <div className="registration-card-heading"><span><Mail size={22} /></span><div><h2>Accept your invitation</h2><p>Invitations are linked to the official university email and assigned access scope.</p></div></div>
          {invitationState !== "valid" && <div className="inline-error" role="alert"><CircleAlert size={18} /><span><strong>{invitationState === "expired" ? "Invitation expired" : "Invitation revoked"}</strong><br />This invitation cannot be used. Request a new invitation from the authorised university provisioning team.</span></div>}
          <form onSubmit={invitationSubmit}>
            <label>Invitation email address<input required type="email" defaultValue={type === "supervisor" ? "e.owusu@university.example" : "esi.addo@university.example"} /></label>
            <label>Invitation code<input required autoComplete="one-time-code" placeholder="Enter the code from your secure invitation" /></label>
            <div className="invitation-validity"><Clock3 size={19} /><p><strong>Invitation validity</strong> This prototype invitation is shown as valid for 48 hours and can be accepted once.</p></div>
            <div className="registration-actions"><Link className="button secondary" to="/register">Back</Link><button className="button primary" disabled={invitationState !== "valid"}>Validate invitation<ArrowRight size={17} /></button></div>
          </form>
          <div className="prototype-state-controls" aria-label="Prototype invitation status examples"><span>Prototype invitation examples</span><button className={invitationState === "valid" ? "selected" : ""} onClick={() => setInvitationState("valid")}>Pending and valid</button><button className={invitationState === "expired" ? "selected" : ""} onClick={() => setInvitationState("expired")}>Expired</button><button className={invitationState === "revoked" ? "selected" : ""} onClick={() => setInvitationState("revoked")}>Revoked</button></div>
        </>}
        {stage === 2 && <>
          <div className="registration-card-heading"><span><KeyRound size={22} /></span><div><h2>Verify identity and secure account</h2><p>Confirm your provisioned identity and configure a second authentication factor.</p></div></div>
          {error && <div className="inline-error" role="alert"><CircleAlert size={18} />{error}</div>}
          <form onSubmit={(event) => { event.preventDefault(); if (password !== confirmation) return setError("The passwords do not match."); setError(""); setStage(3); }}>
            <label>Full name<input required defaultValue={type === "supervisor" ? "Dr. Emmanuel Owusu" : "Esi Addo"} /></label>
            <label>Official university email<input required type="email" disabled defaultValue={type === "supervisor" ? "e.owusu@university.example" : "esi.addo@university.example"} /><small>This identity comes from the authorised invitation and cannot be changed here.</small></label>
            <PasswordFields prefix={type} password={password} confirmation={confirmation} onPassword={setPassword} onConfirmation={setConfirmation} />
            <fieldset><legend>Multi-factor authentication method</legend><label className="choice-control"><input required type="radio" name={`${type}-mfa`} defaultChecked /> Authenticator application</label><label className="choice-control"><input required type="radio" name={`${type}-mfa`} /> Security key</label></fieldset>
            <label>Prototype MFA code<input required inputMode="numeric" maxLength={6} placeholder="Enter any 6 digits for this prototype" /></label>
            <div className="registration-actions"><button type="button" className="button secondary" onClick={() => setStage(1)}>Back</button><button className="button primary">Confirm account setup<ArrowRight size={17} /></button></div>
          </form>
        </>}
        {stage === 3 && <>
          <div className="registration-card-heading"><span><ShieldCheck size={22} /></span><div><h2>Confirm assigned access</h2><p>These assignments are supplied by the simulated provisioning record and cannot be selected or changed here.</p></div></div>
          <section className="provisioned-scope"><h3>{type === "supervisor" ? "Assigned departments" : "Assigned organisational scope"}</h3>{config.departments.map((department) => <div key={department}><Building2 size={18} />{department}</div>)}</section>
          <section className="provisioned-scope"><h3>Application permissions</h3>{config.scope.map((permission) => <div key={permission}><CheckCircle2 size={18} />{permission}</div>)}</section>
          {type === "supervisor" ? <div className="information-note"><CircleAlert size={19} /><p>Department membership does not automatically grant company verification permission for every submission. Verification scope must be explicitly assigned through the university provisioning process.</p></div> : <div className="information-note"><Eye size={19} /><p>This administrator account remains read-only. It cannot edit reports, approve companies or placements, manage student applications, or modify supervisor records.</p></div>}
          <div className="registration-actions"><button className="button secondary" onClick={() => setStage(2)}>Back</button><button className="button primary" onClick={() => setStage(4)}>Activate account<ArrowRight size={17} /></button></div>
        </>}
        {stage === 4 && <div className="registration-complete" role="status"><span><CheckCircle2 size={34} /></span><h2>Account activated</h2><p>Your prototype {config.title} account is active with the access scope shown in the previous step.</p><button className="button primary" onClick={() => navigate(config.dashboard)}>Continue to {config.title} Dashboard<ArrowRight size={17} /></button></div>}
      </div>
    </RegistrationShell>
  );
}

export function ForgotPassword() {
  const [sent, setSent] = useState(false);
  return <RegistrationShell title="Reset your password" description="Request a secure password-reset message without revealing whether an account exists."><div className="registration-card">{sent ? <div className="registration-complete" role="status"><span><Mail size={32} /></span><h2>Check your email</h2><p>If an active account matches the address provided, password-reset instructions will be sent. This prototype does not send email.</p><Link className="button primary" to="/reset-password">Open prototype reset screen</Link></div> : <><div className="registration-card-heading"><span><LockKeyhole size={22} /></span><div><h2>Forgot password</h2><p>Enter the email associated with your UGIA account.</p></div></div><form onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label>Account email address<input required type="email" autoComplete="email" /></label><div className="registration-actions"><Link className="button secondary" to="/">Back to sign in</Link><button className="button primary">Request reset instructions</button></div></form></>}</div></RegistrationShell>;
}

export function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");
  return <RegistrationShell title="Choose a new password" description="This prototype demonstrates a secure password-reset completion screen."><div className="registration-card">{complete ? <div className="registration-complete" role="status"><span><CheckCircle2 size={34} /></span><h2>Password updated</h2><p>Your prototype password has been updated. No production account was changed.</p><Link className="button primary" to="/">Return to sign in</Link></div> : <><div className="registration-card-heading"><span><KeyRound size={22} /></span><div><h2>Create new password</h2><p>The reset link is shown as valid for this prototype session.</p></div></div>{error && <div className="inline-error" role="alert"><CircleAlert size={18} />{error}</div>}<form onSubmit={(event) => { event.preventDefault(); if (password !== confirmation) return setError("The passwords do not match."); setComplete(true); }}><PasswordFields prefix="reset" password={password} confirmation={confirmation} onPassword={setPassword} onConfirmation={setConfirmation} /><div className="registration-actions"><Link className="button secondary" to="/">Cancel</Link><button className="button primary">Update password</button></div></form></>}</div></RegistrationShell>;
}
