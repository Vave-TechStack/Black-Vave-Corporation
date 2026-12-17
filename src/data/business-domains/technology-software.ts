import type { BusinessDomain } from "./types";

export const technologySoftware: BusinessDomain = {
  slug: "technology-software",
  title: "Technology & Software",
  category: "Technology & Software",
  shortDescription:
    "Software development and IT services spanning custom applications, web and mobile products, SaaS development, enterprise systems, AI, cloud, data engineering, support and consulting.",
  fullDescription:
    "Black Vave's technology business covers the full lifecycle of software product development and IT delivery — from discovery and architecture through engineering, integration, support and ongoing enhancement. This page details twelve customer-facing offerings, from custom software and web/mobile applications to SaaS development, enterprise solutions, AI and automation, cloud and DevOps, integration, data engineering, maintenance, consulting and dedicated teams. It also separates services delivered directly to customers from BVC-owned products and subscription offerings, which are described only as under development or planned where appropriate. Delivery capabilities and client technology solutions remain documented on the existing Services and Solutions pages and are linked below rather than repeated here.",
  icon: "Code2",
  status: "Enquiries welcome",
  scopeNote:
    "This domain describes Black Vave's own software and IT delivery business. Technology we engineer for client organisations is presented under Services, Solutions and the relevant Industry pages; those links are provided below rather than duplicated here. No BVC-owned software product or SaaS subscription is represented as operational merely because it is described on this page.",
  businessModel: [
    {
      type: "Services delivered directly to customers",
      description:
        "Engineering and support work performed under a defined customer engagement, with agreed scope, deliverables and handover.",
      status: "Currently available",
      examples: [
        "Custom software development",
        "Web and mobile application development",
        "API and system integration",
        "Software maintenance and support",
      ],
    },
    {
      type: "Custom development projects",
      description:
        "Fixed-scope or iterative builds delivered to a customer's specification and handed over on agreed terms.",
      status: "Currently available",
      examples: ["Enterprise applications", "Product MVPs", "Legacy modernisation"],
    },
    {
      type: "Consulting and discovery engagements",
      description:
        "Time-boxed advisory work that turns an idea or operational problem into a scoped, technically realistic plan.",
      status: "Currently available",
      examples: [
        "Feasibility assessment",
        "Architecture options",
        "Build-versus-buy guidance",
        "Delivery roadmap",
      ],
    },
    {
      type: "Dedicated development teams",
      description:
        "Agreed engineering capacity working within the client's governance, backlog and reporting rhythm.",
      status: "Currently available",
      examples: ["Team extension", "Sprint delivery", "Knowledge transfer"],
    },
    {
      type: "Products developed and owned by Black Vave",
      description:
        "Product concepts intended for BVC ownership. No operational product, live user base or customer result is claimed at this stage.",
      status: "Under development",
      examples: ["Internal product concepts", "Reusable platform foundations"],
    },
    {
      type: "SaaS products offered through subscriptions",
      description:
        "Subscription-delivered products are a planned business model. No live subscription service, pricing, account system or payment capability is presented.",
      status: "Planned",
      examples: ["Future multi-tenant products", "Future subscription packaging"],
    },
  ],
  products: [
    {
      icon: "Code2",
      title: "Custom Software Development",
      description:
        "Purpose-built applications designed around defined business processes, data models and integration requirements.",
      availability: "Currently available",
      whatItIs:
        "Bespoke application engineering built around a specific business process rather than a generic off-the-shelf configuration.",
      whatWeProvide: [
        "Discovery and requirements mapping",
        "Architecture and technical design",
        "Frontend, backend and database implementation",
        "Quality assurance and release support",
      ],
      targetCustomers: [
        "Enterprises with unique internal processes",
        "SMEs replacing spreadsheets or disconnected tools",
        "Product teams needing a custom build partner",
      ],
      problemsSolved: [
        "Off-the-shelf tools do not match the actual workflow",
        "Manual hand-offs and duplicated data",
        "Legacy systems that cannot be extended cleanly",
      ],
      features: [
        "Modular architecture",
        "Role-based access",
        "Audit-friendly records",
        "API-ready integration points",
      ],
      deliverables: [
        "Scoped requirements document",
        "Architecture and data model",
        "Working application build",
        "Release and handover documentation",
      ],
      engagementModel:
        "Fixed-scope project or iterative delivery in agreed sprints, with a named delivery lead and review checkpoints.",
      relatedHref: "/services/software-engineering",
      relatedLabel: "Software Engineering service",
    },
    {
      icon: "Monitor",
      title: "Web Application Development",
      description:
        "Responsive, browser-based business applications delivered as secure web products.",
      availability: "Currently available",
      whatItIs:
        "Browser-based applications for internal teams, customer portals and operational workflows, designed for use across desktop and mobile browsers.",
      whatWeProvide: [
        "Interface implementation from approved designs",
        "Frontend and backend application development",
        "Authentication and role-based access flows",
        "Deployment and release preparation support",
      ],
      targetCustomers: [
        "Businesses launching customer or partner portals",
        "Operations teams needing internal admin tools",
        "Commerce and publishing teams with content workflows",
      ],
      problemsSolved: [
        "Slow or outdated web interfaces",
        "Disconnected portals with repeated data entry",
        "Poor usability on smaller screens",
      ],
      features: [
        "Responsive layouts",
        "Dashboard and reporting views",
        "Form and approval workflows",
        "Integration hooks for existing systems",
      ],
      deliverables: [
        "Approved UI implementation",
        "Web application build",
        "Admin and configuration modules",
        "Deployment guide",
      ],
      engagementModel:
        "Sprint-based build with design, QA and stakeholder review checkpoints.",
      relatedHref: "/services/digital-experience",
      relatedLabel: "Digital Experience service",
    },
    {
      icon: "Smartphone",
      title: "Mobile Application Development",
      description:
        "Native or cross-platform mobile experiences scoped to a defined business use case.",
      availability: "Currently available",
      whatItIs:
        "Mobile applications for iOS and Android, delivered as part of an agreed product scope rather than as a published BVC product.",
      whatWeProvide: [
        "Platform and experience scoping",
        "Mobile interface implementation",
        "API and data integration",
        "Release preparation and handover support",
      ],
      targetCustomers: [
        "Field-service and distributed teams",
        "Customer-facing brands needing an app channel",
        "Internal workforce teams replacing paper processes",
      ],
      problemsSolved: [
        "Field teams without timely access to information",
        "Weak mobile engagement with customers",
        "Duplicate entry between mobile and back-office systems",
      ],
      features: [
        "Role-aware navigation",
        "Offline-friendly workflow design where required",
        "Notification integration points",
        "Analytics and reporting hooks",
      ],
      deliverables: [
        "Mobile application build",
        "API integration layer",
        "Release checklist",
        "Maintenance handover notes",
      ],
      engagementModel:
        "Discovery, prototype, build and release-support phases agreed before implementation.",
      relatedHref: "/services/digital-experience",
      relatedLabel: "Digital Experience service",
    },
    {
      icon: "Cloud",
      title: "SaaS Product Development",
      description:
        "Engineering of multi-tenant software products designed for subscription delivery. This is a development capability, not a live BVC subscription product.",
      availability: "Currently available",
      whatItIs:
        "Product engineering for organisations that want to deliver software as a service, covering tenancy, administration and productised packaging at the architecture level.",
      whatWeProvide: [
        "Multi-tenant architecture planning",
        "Product MVP and roadmap delivery",
        "Administration console development",
        "Usage reporting and configuration foundations",
      ],
      targetCustomers: [
        "Founders validating a software product idea",
        "Product teams productising an internal tool",
        "Businesses needing a subscription-ready platform build",
      ],
      problemsSolved: [
        "MVPs that cannot scale beyond a single customer",
        "Weak separation between tenant data and configuration",
        "Internal tools that were never designed for product delivery",
      ],
      features: [
        "Tenant isolation design",
        "Role and permission models",
        "Feature configuration foundations",
        "Usage reporting layers",
      ],
      deliverables: [
        "Product architecture document",
        "MVP application build",
        "Operations and administration console",
        "Scale-out plan",
      ],
      engagementModel:
        "Product discovery followed by staged MVP releases. BVC-owned SaaS subscriptions remain planned and are not offered as a live service on this page.",
      relatedHref: "/solutions#custom-business-applications",
      relatedLabel: "Custom Business Applications solution",
    },
    {
      icon: "Building2",
      title: "Enterprise Software Solutions",
      description:
        "Integrated application suites for complex, multi-department organisational processes.",
      availability: "Currently available",
      whatItIs:
        "Integrated software that connects departments, approvals and records around a shared operational model.",
      whatWeProvide: [
        "Domain and process modelling",
        "Workflow orchestration",
        "Enterprise system integration",
        "Governance and administration capabilities",
      ],
      targetCustomers: [
        "Large organisations with many departments",
        "Multi-site businesses with inconsistent processes",
        "Teams replacing fragmented internal systems",
      ],
      problemsSolved: [
        "Siloed systems with no shared view",
        "Inconsistent approvals across departments",
        "Limited visibility of cross-functional work",
      ],
      features: [
        "Configurable workflow engine",
        "Role-based access control",
        "Consolidated reporting",
        "Audit-friendly activity records",
      ],
      deliverables: [
        "Solution blueprint",
        "Integrated application suite",
        "Migration and rollout support",
        "Administrator documentation",
      ],
      engagementModel:
        "Programme-based delivery with phased rollout and agreed governance checkpoints.",
      relatedHref: "/services/enterprise-applications",
      relatedLabel: "Enterprise Applications service",
    },
    {
      icon: "Bot",
      title: "AI & Automation Solutions",
      description:
        "Applied AI and workflow automation layered onto existing systems to reduce repetitive manual effort.",
      availability: "Currently available",
      whatItIs:
        "Practical automation and AI-assisted workflows designed around a defined operational problem, with human review where appropriate.",
      whatWeProvide: [
        "Use-case assessment and pilot scoping",
        "Automation and model-selection guidance",
        "Workflow design and implementation",
        "Evaluation and handover support",
      ],
      targetCustomers: [
        "Document-heavy operations teams",
        "Finance, HR and administration functions",
        "Businesses with repetitive approval or reporting cycles",
      ],
      problemsSolved: [
        "Manual document handling and data capture",
        "Slow approvals across teams",
        "Repetitive reporting with little decision support",
      ],
      features: [
        "Document processing workflows",
        "Approval automation",
        "Decision-support dashboards",
        "Human review steps",
      ],
      deliverables: [
        "Automation roadmap",
        "Implemented pilot workflow",
        "Evaluation notes",
        "Operational handover documentation",
      ],
      engagementModel:
        "Pilot-first engagement, followed by broader rollout only where the agreed evaluation is successful.",
      relatedHref: "/services/ai-automation",
      relatedLabel: "AI & Intelligent Automation service",
    },
    {
      icon: "CloudUpload",
      title: "Cloud & DevOps Services",
      description:
        "Cloud infrastructure and delivery pipeline engineering that supports reliable application release and operation.",
      availability: "Currently available",
      whatItIs:
        "Environment, pipeline and observability work that makes application delivery repeatable and easier to operate.",
      whatWeProvide: [
        "Environment design and configuration",
        "CI/CD pipeline setup",
        "Monitoring and observability hooks",
        "Release and rollback runbooks",
      ],
      targetCustomers: [
        "Teams modernising manual deployments",
        "Product teams needing repeatable releases",
        "Organisations consolidating cloud environments",
      ],
      problemsSolved: [
        "Manual and error-prone deployments",
        "Environment drift between staging and production",
        "Limited visibility of application failures",
      ],
      features: [
        "CI/CD pipelines",
        "Environment configuration",
        "Monitoring integration",
        "Rollback planning",
      ],
      deliverables: [
        "Environment blueprint",
        "Pipeline configuration",
        "Monitoring setup",
        "Operational runbooks",
      ],
      engagementModel:
        "Assessment and implementation sprint, with support continued by separate agreement where required.",
      relatedHref: "/services/cloud-devops",
      relatedLabel: "Cloud & DevOps service",
    },
    {
      icon: "Plug",
      title: "API & System Integration",
      description:
        "API-led connectivity between internal applications, third-party platforms and legacy systems.",
      availability: "Currently available",
      whatItIs:
        "Integration engineering that allows separate systems to exchange data through documented interfaces rather than manual transfer.",
      whatWeProvide: [
        "System and data-flow mapping",
        "API design and documentation",
        "Connector and adapter development",
        "Integration testing support",
      ],
      targetCustomers: [
        "Organisations with multiple disconnected tools",
        "Product teams extending an existing platform",
        "Businesses replacing file-based data exchange",
      ],
      problemsSolved: [
        "Duplicate data entry across systems",
        "Brittle file transfers and scheduled imports",
        "No single source of truth for shared records",
      ],
      features: [
        "REST and GraphQL-style interfaces",
        "Data mapping and validation",
        "Error handling patterns",
        "Versioning documentation",
      ],
      deliverables: [
        "Integration architecture",
        "API specification",
        "Connector implementations",
        "Integration test evidence",
      ],
      engagementModel:
        "System discovery followed by iterative connector delivery and verification.",
      relatedHref: "/solutions#enterprise-workflow-platforms",
      relatedLabel: "Enterprise Workflow Platforms solution",
    },
    {
      icon: "Database",
      title: "Database & Data Engineering",
      description:
        "Data modelling, pipeline and reporting foundation work that makes business information consistent and usable.",
      availability: "Currently available",
      whatItIs:
        "The data foundation beneath applications and reporting: models, pipelines, quality checks and analysis-ready datasets.",
      whatWeProvide: [
        "Schema and data model design",
        "Migration and consolidation planning",
        "Data pipeline implementation",
        "Data quality checks and reporting datasets",
      ],
      targetCustomers: [
        "Analytics and operations teams",
        "Businesses consolidating data from multiple systems",
        "Product teams needing reliable application data",
      ],
      problemsSolved: [
        "Inconsistent or duplicated records",
        "Slow and manual report preparation",
        "Data trapped in separate systems",
      ],
      features: [
        "Normalised data models",
        "Pipeline orchestration",
        "Quality validation steps",
        "Dashboard-ready data layers",
      ],
      deliverables: [
        "Data model documentation",
        "Pipeline implementation",
        "Data dictionary",
        "Reporting datasets",
      ],
      engagementModel:
        "Assessment and phased implementation, with data-owner reviews at each stage.",
      relatedHref: "/services/data-analytics",
      relatedLabel: "Data & Analytics service",
    },
    {
      icon: "Users",
      title: "HRMS Software",
      description:
        "Human resource management platforms covering employee records, leave, attendance and self-service workflows.",
      status: "Enquiries welcome",
      relatedHref: "/business-domains/hr-workforce",
      relatedLabel: "HR & Workforce domain",
    },
    {
      icon: "DollarSign",
      title: "Payroll Management Software",
      description:
        "Payroll calculation, approval and reporting workflows integrated with workforce data and finance processes.",
      status: "Enquiries welcome",
      relatedHref: "/business-domains/hr-workforce",
      relatedLabel: "HR & Workforce domain",
    },
    {
      icon: "GraduationCap",
      title: "Education Applications",
      description:
        "Learning and administration applications for education providers. Detailed sector technology is linked on the Education industry page.",
      status: "Enquiries welcome",
      relatedHref: "/industries/education",
      relatedLabel: "Education industry page",
    },
    {
      icon: "Stethoscope",
      title: "Hospital Management Software",
      description:
        "Administrative and operational hospital systems. Clinical technology descriptions remain on the Healthcare industry page.",
      status: "Enquiries welcome",
      relatedHref: "/industries/healthcare",
      relatedLabel: "Healthcare industry page",
    },
    {
      icon: "Workflow",
      title: "Business Automation Solutions",
      description:
        "Workflow engines, approvals and document processing that reduce repetitive manual effort across departments.",
      status: "Enquiries welcome",
      relatedHref: "/solutions#ai-business-automation",
      relatedLabel: "AI Business Automation solution",
    },
  ],
  services: [
    {
      icon: "Wrench",
      title: "Software Maintenance & Support",
      description:
        "Ongoing care for delivered applications: defect handling, dependency updates and agreed enhancement support.",
      availability: "Currently available",
      whatItIs:
        "Structured post-release support for applications we have delivered or taken on under an agreed handover.",
      whatWeProvide: [
        "Issue intake and triage",
        "Defect investigation and patch delivery",
        "Dependency and version review",
        "Minor enhancement support",
      ],
      targetCustomers: [
        "Organisations running custom applications",
        "Teams without a full internal support function",
        "Businesses managing legacy systems that still matter",
      ],
      problemsSolved: [
        "Unmanaged technical debt",
        "Slow response to application defects",
        "Outdated dependencies and unclear release history",
      ],
      features: [
        "Agreed intake process",
        "Prioritised defect handling",
        "Release notes",
        "Knowledge base and runbook updates",
      ],
      deliverables: [
        "Support runbook",
        "Defect and change log",
        "Release notes",
        "Periodic review summary",
      ],
      engagementModel:
        "Retainer or agreed support window with defined severity handling and reporting cadence.",
      relatedHref: "/services/software-engineering",
      relatedLabel: "Software Engineering service",
    },
    {
      icon: "Compass",
      title: "Product Development and Technology Consulting",
      description:
        "Upfront advisory that turns an idea or operational problem into a scoped, technically realistic plan.",
      availability: "Currently available",
      whatItIs:
        "Time-boxed discovery and advisory work that reduces uncertainty before a build decision is made.",
      whatWeProvide: [
        "Feasibility and constraint review",
        "Architecture option comparison",
        "Build-versus-buy guidance",
        "Roadmap and estimate ranges",
      ],
      targetCustomers: [
        "Founders validating a product concept",
        "Business sponsors defining a technology initiative",
        "Internal innovation and procurement teams",
      ],
      problemsSolved: [
        "Unclear scope and success criteria",
        "Unrealistic timelines or budget assumptions",
        "Technology choices made before requirements are understood",
      ],
      features: [
        "Discovery workshops",
        "Option papers",
        "Risk register",
        "Phased delivery roadmap",
      ],
      deliverables: [
        "Discovery report",
        "Architecture recommendation",
        "Delivery roadmap",
        "Estimate range with assumptions",
      ],
      engagementModel:
        "Fixed-duration consulting engagement, followed by an optional delivery proposal.",
      relatedHref: "/services/digital-transformation",
      relatedLabel: "Digital Transformation service",
    },
    {
      icon: "Users",
      title: "Dedicated Development Teams",
      description:
        "A scoped team-extension model where Black Vave provides agreed engineering capacity under client direction.",
      availability: "Currently available",
      whatItIs:
        "An engagement model that adds engineering capacity to a client's existing delivery setup rather than taking over the whole product.",
      whatWeProvide: [
        "Agreed team composition",
        "Sprint execution within the client backlog",
        "Delivery coordination and progress reporting",
        "Knowledge transfer and handover",
      ],
      targetCustomers: [
        "Product teams needing extra capacity",
        "Enterprises without local hiring bandwidth",
        "Teams managing a temporary delivery peak",
      ],
      problemsSolved: [
        "Hiring delays for critical skills",
        "Fragmented contractor arrangements",
        "Loss of continuity between delivery phases",
      ],
      features: [
        "Defined team roles",
        "Shared backlog and rituals",
        "Regular progress reporting",
        "Code and documentation handover",
      ],
      deliverables: [
        "Team onboarding plan",
        "Sprint reports",
        "Code repository access and documentation",
        "Knowledge-transfer sessions",
      ],
      engagementModel:
        "Monthly or quarterly team engagement with agreed capacity, governance and reporting.",
      relatedHref: "/services/software-engineering",
      relatedLabel: "Software Engineering service",
    },
    {
      icon: "Settings",
      title: "Software Development & IT Services",
      description:
        "End-to-end delivery from requirements and architecture through build, quality assurance and release.",
      status: "Enquiries welcome",
    },
    {
      icon: "Compass",
      title: "Product Discovery & Architecture",
      description:
        "Scope definition, technical architecture and delivery planning before implementation begins.",
      status: "Enquiries welcome",
    },
    {
      icon: "RefreshCw",
      title: "Application Modernisation",
      description:
        "Structured modernisation of legacy applications, data access and integration layers.",
      status: "Enquiries welcome",
    },
    {
      icon: "Plug",
      title: "Systems Integration",
      description:
        "API-led integration between internal systems, third-party services and existing enterprise platforms.",
      status: "Enquiries welcome",
    },
    {
      icon: "ShieldCheck",
      title: "Quality & Release Support",
      description:
        "Test planning, defect triage and release coordination aligned to the agreed delivery scope.",
      status: "Enquiries welcome",
    },
    {
      icon: "LayoutDashboard",
      title: "Product Engineering Governance",
      description:
        "Transparent planning, reporting and change control throughout the product lifecycle.",
      status: "Enquiries welcome",
    },
  ],
  useCases: [
    {
      icon: "Rocket",
      title: "Launching a New Software Product",
      description:
        "Move from an idea to a scoped product plan, architecture and first release without building disconnected prototypes.",
    },
    {
      icon: "Building2",
      title: "Modernising Internal Systems",
      description:
        "Replace fragmented tools with integrated applications that reflect actual business processes.",
    },
    {
      icon: "Gauge",
      title: "Automating Repetitive Operations",
      description:
        "Standardise approvals, document handling and reporting so teams can focus on higher-value work.",
    },
  ],
  relatedServices: [
    "software-engineering",
    "ai-automation",
    "digital-transformation",
    "cloud-devops",
    "enterprise-applications",
    "data-analytics",
    "digital-experience",
  ],
  relatedIndustries: [
    "education",
    "healthcare",
    "financial-services",
    "enterprise-organizations",
    "startups-smes",
  ],
  seoTitle: "Technology & Software Business Domain",
  seoDescription:
    "Detailed Black Vave technology and software offerings: custom software, web and mobile apps, SaaS development, enterprise systems, AI automation, cloud, integration, data engineering, support, consulting and dedicated teams.",
};
