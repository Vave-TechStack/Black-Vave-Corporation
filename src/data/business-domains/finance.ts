import type { BusinessDomain } from "./types";

export const finance: BusinessDomain = {
  slug: "finance",
  title: "Finance",
  category: "Finance",
  shortDescription:
    "Non-regulated business financial management support, financial management software and payroll and financial process support.",
  fullDescription:
    "Our finance domain focuses on business financial management support, financial management software and payroll and financial process support. We do not provide regulated financial advisory, investment management, fund handling, banking or lending services, and we do not claim any regulatory registration or licence. Scope is confirmed in writing for each engagement.",
  icon: "BarChart3",
  status: "Subject to confirmation",
  scopeNote:
    "Regulated financial services are explicitly out of scope. Offerings are limited to business support and software enablement, subject to applicable approvals and a written scope confirmation.",
  products: [
    {
      icon: "Scale",
      title: "Financial Consultancy",
      description:
        "Operational finance process guidance limited to non-regulated business support; not investment, tax or legal advice.",
      status: "Subject to confirmation",
    },
    {
      icon: "BarChart3",
      title: "Business Financial Management Support",
      description:
        "Management reporting, budget tracking and financial workflow support for internal teams.",
      status: "Subject to confirmation",
    },
    {
      icon: "Gauge",
      title: "Money Management Solutions",
      description:
        "Internal cash-flow visibility, approval controls and spend tracking — not investment management or fund handling.",
      status: "Subject to confirmation",
    },
    {
      icon: "LayoutDashboard",
      title: "Financial Management Software",
      description:
        "Software for approvals, reconciliations, reporting and financial data workflows.",
      status: "Enquiries welcome",
    },
    {
      icon: "DollarSign",
      title: "Payroll and Financial Process Support",
      description:
        "Coordination between payroll inputs, approvals and finance reporting cycles.",
      status: "Subject to confirmation",
    },
  ],
  services: [
    {
      icon: "FileSearch",
      title: "Finance Process Review",
      description:
        "Review of existing workflows to identify manual hand-offs and reporting gaps.",
    },
    {
      icon: "LineChart",
      title: "Management Reporting Support",
      description:
        "Practical reporting views for budgets, costs and operating performance.",
    },
    {
      icon: "ListChecks",
      title: "Approval & Control Workflows",
      description:
        "Structured approval paths and audit-friendly records for approved finance processes.",
    },
    {
      icon: "DollarSign",
      title: "Payroll Process Coordination",
      description:
        "Input checks and hand-offs between workforce data and the finance function.",
    },
    {
      icon: "Workflow",
      title: "Financial Workflow Automation",
      description:
        "Automation of repetitive approvals, reconciliation support and report preparation.",
    },
    {
      icon: "Database",
      title: "Finance Data Enablement",
      description:
        "Data preparation and dashboard support for internal financial decision-making.",
    },
  ],
  useCases: [
    {
      icon: "BarChart3",
      title: "Clearer Management Reporting",
      description:
        "Give business leaders consistent views of budgets, costs and financial workflows.",
    },
    {
      icon: "RefreshCw",
      title: "Payroll-to-Finance Hand-offs",
      description:
        "Reduce manual coordination between payroll inputs and finance approvals.",
    },
    {
      icon: "Gauge",
      title: "Budget and Approval Tracking",
      description:
        "Track spend, approvals and cash-flow visibility without implying fund management.",
    },
  ],
  relatedServices: [
    "data-analytics",
    "enterprise-applications",
    "digital-transformation",
  ],
  relatedIndustries: [
    "financial-services",
    "enterprise-organizations",
    "startups-smes",
    "professional-services",
  ],
  seoTitle: "Finance Business Domain",
  seoDescription:
    "Explore Black Vave's finance domain: non-regulated financial management support, financial management software and payroll process support, subject to scope confirmation.",
};
