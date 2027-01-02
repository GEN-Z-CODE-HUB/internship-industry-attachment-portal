import { FormEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  Check,
  CircleAlert,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { AuthApiError } from "./auth-api";
import { useAuth } from "./AuthProvider";
import { dashboardPathForRole } from "./auth-routing";
import { BackendStatusNotice } from "./BackendStatus";

type FieldErrors = {
  email?: string;
  password?: string;
};

export default function SignIn() {
  const navigate = useNavigate();
  const { user, notice, signIn, clearNotice } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [authError, setAuthError] = useState("");
  const [resetNotice, setResetNotice] = useState(false);

  useEffect(() => {
    if (user) navigate(dashboardPathForRole(user.role), { replace: true });
  }, [navigate, user]);

  const clearAuthState = () => {
    setAuthError("");
    setResetNotice(false);
    clearNotice();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!email.trim()) nextErrors.email = "Enter your university or work email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter your password.";
    else if (password.length < 8) nextErrors.password = "Password must contain at least 8 characters.";

    setErrors(nextErrors);
    setResetNotice(false);
    if (Object.keys(nextErrors).length) {
      setAuthError("");
      return;
    }

    setIsSubmitting(true);
    setAuthError("");
    try {
      await signIn(email.trim().toLowerCase(), password);
      setPassword("");
    } catch (error) {
      setAuthError(
        error instanceof AuthApiError
          ? error.message
          : "Unable to reach the sign-in service. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-story" aria-labelledby="auth-headline">
        <div className="auth-story-glow one" />
        <div className="auth-story-glow two" />
        <header className="auth-brand">
          <span className="auth-brand-mark"><GraduationCap size={25} /></span>
          <span><strong>UGIA</strong><small>Internship Management Portal</small></span>
        </header>

        <div className="auth-story-copy">
          <span className="auth-kicker"><i /> UNIVERSITY–INDUSTRY CONNECTIONS</span>
          <h1 id="auth-headline">Your Internship<br />Journey Starts Here.</h1>
          <p>
            A secure, connected workspace for students, partner companies,
            academic supervisors and department administrators.
          </p>
        </div>

        <div className="career-illustration" aria-hidden="true">
          <div className="career-window">
            <div className="career-window-bar"><i /><i /><i /><span /></div>
            <div className="career-window-body">
              <div className="career-profile">
                <span><Users size={18} /></span>
                <div><i /><i /></div>
                <b><Check size={11} /></b>
              </div>
              <div className="career-progress"><span /><span /><span /></div>
              <div className="career-cards"><i /><i /><i /></div>
            </div>
          </div>
          <div className="career-node node-education"><BookOpenText size={21} /><span>Learn</span></div>
          <div className="career-node node-work"><BriefcaseBusiness size={21} /><span>Grow</span></div>
          <div className="career-node node-company"><Building2 size={21} /><span>Connect</span></div>
          <svg className="career-lines" viewBox="0 0 560 310">
            <path d="M100 183 C160 110 190 125 247 153" />
            <path d="M303 153 C360 107 398 120 463 76" />
            <path d="M305 185 C380 210 408 238 476 244" />
          </svg>
        </div>

        <footer className="auth-story-footer">
          <span><ShieldCheck size={16} /> Secure institutional access</span>
          <small>© 2026 Internship & Industrial Attachment Programme</small>
        </footer>
      </section>

      <section className="auth-panel" aria-label="Sign in">
        <div className="auth-panel-inner">
          <div className="auth-mobile-brand">
            <span className="auth-brand-mark"><GraduationCap size={22} /></span>
            <span><strong>UGIA</strong><small>Internship Management Portal</small></span>
          </div>

          <div className="auth-card">
            <div className="auth-card-heading">
              <span className="auth-lock"><LockKeyhole size={20} /></span>
              <div>
                <h2>Welcome back</h2>
                <p>Sign in to continue to your portal workspace.</p>
              </div>
            </div>

            {authError && (
              <div className="auth-alert error" role="alert">
                <CircleAlert size={18} />
                <div><strong>Unable to sign in</strong><p>{authError}</p></div>
              </div>
            )}
            {notice && (
              <div className="auth-alert info" role="status">
                <ShieldCheck size={18} />
                <div><strong>Sign-in status</strong><p>{notice}</p></div>
              </div>
            )}
            {resetNotice && (
              <div className="auth-alert info" role="status">
                <Mail size={18} />
                <div><strong>Reset instructions requested</strong><p>If this account exists, instructions will be sent to the email address entered above.</p></div>
              </div>
            )}

            <form className="auth-form" onSubmit={submit} noValidate>
              <label className={errors.email ? "auth-field invalid" : "auth-field"}>
                <span>Email address</span>
                <div>
                  <Mail size={18} />
                  <input
                    type="email"
                    autoComplete="username"
                    placeholder="name@university.edu.gh"
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : "email-hint"}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setErrors((current) => ({ ...current, email: undefined }));
                      clearAuthState();
                    }}
                  />
                </div>
                {errors.email ? <small id="email-error"><CircleAlert size={13} />{errors.email}</small> : <small id="email-hint">Use the email address assigned to your portal account.</small>}
              </label>

              <label className={errors.password ? "auth-field invalid" : "auth-field"}>
                <span>Password</span>
                <div>
                  <LockKeyhole size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setErrors((current) => ({ ...current, password: undefined }));
                      clearAuthState();
                    }}
                  />
                  <button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Hide password" : "Show password"}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <small id="password-error"><CircleAlert size={13} />{errors.password}</small>}
              </label>

              <div className="auth-options">
                <span className="auth-session-note">Sign-in is not saved after a page reload.</span>
                <Link className="auth-link" to="/forgot-password">Forgot password?</Link>
              </div>

              <button className="auth-submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
                {isSubmitting ? "Signing in…" : "Sign In"} <ArrowRight size={18} />
              </button>
            </form>

            <div className="auth-registration-link">
              Need a UGIA account? <Link to="/register">View registration and invitation options</Link>
            </div>

            <div className="auth-assistance">
              <span><ShieldCheck size={17} /></span>
              <p><strong>Need access to the portal?</strong> Accounts are provisioned by your department or organisation. <a href="mailto:internships@ug.edu.gh">Contact the department</a> for assistance.</p>
            </div>

            <BackendStatusNotice />
          </div>

          <footer className="auth-panel-footer">
            <span>Privacy</span><i /> <span>Terms of use</span><i /> <span>Help centre</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
