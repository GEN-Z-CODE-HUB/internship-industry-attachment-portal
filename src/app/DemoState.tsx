import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type DemoApplication = {
  id: string;
  student: string;
  programme: string;
  company: string;
  position: string;
  appliedOn: string;
  updatedOn: string;
  status: "Submitted" | "Under Review" | "Accepted" | "Rejected";
  interview?: {
    date: string;
    time: string;
    location: string;
    status: "Scheduled" | "Completed";
    outcome?: "Passed" | "Not Passed" | "Pending";
  };
};

export type DemoPlacement = {
  id: string;
  applicationId: string;
  student: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  status: "Confirmed";
  instructions: string;
};

export type DemoReport = {
  id: string;
  title: string;
  period: string;
  preparedBy: string;
  submittedOn?: string;
  status: "Draft" | "Submitted";
  summary: string;
};

type DemoStateValue = {
  applications: DemoApplication[];
  placements: DemoPlacement[];
  companyStatus: "Pending Review" | "Confirmed" | "Rejected";
  reports: DemoReport[];
  addApplication: (application: DemoApplication) => void;
  updateApplication: (id: string, update: Partial<DemoApplication>) => void;
  createPlacement: (placement: DemoPlacement) => void;
  setCompanyStatus: (status: DemoStateValue["companyStatus"]) => void;
  saveReport: (report: DemoReport) => void;
  resetDemo: () => void;
};

type DemoStateData = Pick<DemoStateValue, "applications" | "placements" | "companyStatus" | "reports">;

const initialApplications: DemoApplication[] = [
  { id: "app-ama-mpharma", student: "Ama Mensah", programme: "BSc Computer Science", company: "mPharma Ghana", position: "Software Engineering Intern", appliedOn: "02 Jun 2026", updatedOn: "09 Jun 2026", status: "Under Review" },
  { id: "app-ama-hubtel", student: "Ama Mensah", programme: "BSc Computer Science", company: "Hubtel Ghana", position: "Product Design Intern", appliedOn: "29 May 2026", updatedOn: "08 Jun 2026", status: "Accepted", interview: { date: "12 Jun 2026", time: "10:30 AM", location: "Microsoft Teams", status: "Scheduled", outcome: "Pending" } },
  { id: "app-abena", student: "Abena Kusi", programme: "BSc Computer Science", company: "mPharma Ghana", position: "Software Engineering Intern", appliedOn: "10 Jun 2026", updatedOn: "10 Jun 2026", status: "Submitted" },
  { id: "app-kojo", student: "Kojo Frimpong", programme: "BSc Information Technology", company: "mPharma Ghana", position: "Data Analytics Intern", appliedOn: "08 Jun 2026", updatedOn: "09 Jun 2026", status: "Under Review" },
];

const initialReports: DemoReport[] = [
  { id: "report-q1", title: "2026 Internship Placement Progress Report", period: "June 2026", preparedBy: "Dr. Emmanuel Owusu", submittedOn: "09 Jun 2026", status: "Submitted", summary: "A programme-wide review of company participation, student placements and outstanding registration actions for the June–August attachment cycle." },
  { id: "report-readiness", title: "Company Registration Readiness Brief", period: "May 2026", preparedBy: "Dr. Adwoa Sarpong", submittedOn: "28 May 2026", status: "Submitted", summary: "Summary of verified host organisations, sector coverage and companies requiring additional registration documentation." },
];

const initialState: DemoStateData = {
  applications: initialApplications,
  placements: [] as DemoPlacement[],
  companyStatus: "Pending Review" as const,
  reports: initialReports,
};

const DemoStateContext = createContext<DemoStateValue | null>(null);

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoStateData>(() => {
    try {
      const saved = localStorage.getItem("ugia-demo-state");
      return saved ? { ...initialState, ...JSON.parse(saved) } : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    localStorage.setItem("ugia-demo-state", JSON.stringify(state));
  }, [state]);

  const value = useMemo<DemoStateValue>(() => ({
    ...state,
    addApplication: (application) => setState((current) => ({ ...current, applications: [application, ...current.applications] })),
    updateApplication: (id, update) => setState((current) => ({
      ...current,
      applications: current.applications.map((application: DemoApplication) => application.id === id ? { ...application, ...update } : application),
    })),
    createPlacement: (placement) => setState((current) => ({
      ...current,
      placements: current.placements.some((item: DemoPlacement) => item.applicationId === placement.applicationId)
        ? current.placements
        : [placement, ...current.placements],
    })),
    setCompanyStatus: (companyStatus) => setState((current) => ({ ...current, companyStatus })),
    saveReport: (report) => setState((current) => ({
      ...current,
      reports: [report, ...current.reports.filter((item: DemoReport) => item.id !== report.id)],
    })),
    resetDemo: () => setState(initialState),
  }), [state]);

  return <DemoStateContext.Provider value={value}>{children}</DemoStateContext.Provider>;
}

export function useDemoState() {
  const value = useContext(DemoStateContext);
  if (!value) throw new Error("useDemoState must be used within DemoStateProvider");
  return value;
}
