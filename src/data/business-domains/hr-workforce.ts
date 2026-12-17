import type { BusinessDomain } from "./types";

export const hrWorkforce: BusinessDomain = {
  slug: "hr-workforce",
  title: "HR & Workforce",
  category: "HR & Workforce",
  shortDescription:
    "IT and non-IT manpower supply, recruitment and staffing, HR consultancy, and customer HRMS and payroll software development.",
  fullDescription:
    "Black Vave's HR & Workforce domain covers twenty-one offerings in three areas: Manpower Supply & Staffing, HR Consultancy, and HRMS & Payroll. These are deliberately separated. Manpower supply and recruitment coordinate people against customer-defined roles; HR consulting advises on processes and documentation; and HRMS and payroll work is software developed or configured inside a customer's own environment. Publishing a description here does not mean a software product, hosted portal, employee login or payroll operation is live at Black Vave. Delivery capabilities and technology platforms remain documented on the existing Services, Solutions, Industries and Technology & Software pages and are linked below rather than repeated here.",
  icon: "Users",
  status: "Enquiries welcome",
  scopeNote:
    "This domain separates people services from software work. Supplying manpower, recruiting for a role, advising on HR practice, developing HRMS or payroll software, and supporting payroll administration are distinct engagement types. No recruitment licence, placement guarantee, employer-of-record role, statutory payroll processing, regulated-service approval or standing employee pool is claimed. Technology platforms are documented under HR & Workforce Solutions on the Solutions page and under Technology & Software, and are linked below rather than duplicated here. Services that depend on registrations, permissions or operational setup are marked subject to applicable requirements.",
  presentation: {
    businessModel: {
      title: "How Black Vave Delivers HR & Workforce Services",
      description:
        "Manpower supply, recruitment and placement, HR consulting, software development and payroll support are different engagements. Each category below states what Black Vave does and what it does not claim, with an explicit availability label.",
      note: "Manpower supply, recruitment and placement, HR consulting, software development and payroll support are separate engagement types. No recruitment licence, certification, client reference, partnership, placement guarantee, employee count, delivery capacity, statutory payroll processing or payroll accuracy guarantee is claimed. Items that depend on registrations, permissions or operational setup are marked subject to applicable requirements.",
    },
    products: {
      eyebrow: "HRMS & Payroll Solutions",
      title: "HRMS & Payroll Software Developed for Customers",
      description:
        "The systems below are developed or configured for customers. They are not BVC-operated products, hosted portals or employee login services; availability refers to taking on a scoped development engagement, not to a live Black Vave platform.",
    },
    services: {
      eyebrow: "People Services",
      title: "Manpower, Staffing & HR Consultancy Services",
      description:
        "People services below cover manpower supply, recruitment and staffing, and HR consultancy. Scope and any applicable requirements are confirmed before work starts; no placement, hiring or personnel-availability guarantee is implied.",
    },
  },
  businessModel: [
    {
      type: "IT Manpower Supply",
      description:
        "Technology professionals coordinated against customer-defined roles and agreed engagement terms. This supplies people capacity for a scoped need; it is not a software product and is not a placement guarantee.",
      status: "Currently available",
      examples: [
        "Role definition and skill mapping",
        "Candidate coordination",
        "Joining and handover support",
      ],
    },
    {
      type: "Non-IT Manpower Supply",
      description:
        "Operational and support personnel coordinated for defined functions and locations. This is a workforce support engagement, distinct both from recruitment and from software delivery.",
      status: "Currently available",
      examples: [
        "Function and role scoping",
        "Joining documentation",
        "Reporting hand-offs",
      ],
    },
    {
      type: "Recruitment and Staffing Services",
      description:
        "Sourcing, screening coordination and interview support for approved openings. Recruitment and placement focus on filling a customer's role; the hiring decision and any employment relationship remain with the customer.",
      status: "Currently available",
      examples: [
        "Requirement clarification",
        "Screening coordination",
        "Interview scheduling",
      ],
    },
    {
      type: "HR Consultancy Services",
      description:
        "Advisory and documentation work on HR processes and policies. Consulting recommends and documents; it does not supply personnel or build software unless a separate engagement is agreed, and it is not legal advice.",
      status: "Currently available",
      examples: [
        "Process review",
        "Policy documentation",
        "Implementation guidance",
      ],
    },
    {
      type: "HRMS Software Development and Implementation",
      description:
        "Custom development and configuration of human resource systems inside the customer's own environment. This is software engineering for a customer, not a BVC-hosted HR product, subscription service or employee login.",
      status: "Currently available",
      examples: [
        "Employee records and workflows",
        "Role-based access",
        "Integration and handover",
      ],
    },
    {
      type: "Payroll Software and Payroll Support Services",
      description:
        "Development of payroll input, approval and reporting workflows, together with coordination support around customer-approved processes. Statutory payroll processing, tax filing and regulated payroll services are not claimed.",
      status: "Under development",
      examples: [
        "Payroll input validation",
        "Approval tracking",
        "Finance hand-off coordination",
      ],
    },
  ],
  products: [
    {
      icon: "LayoutDashboard",
      title: "HRMS Software Solutions",
      description:
        "Customer-owned human resource management systems designed around approved HR processes and integration requirements.",
      availability: "Currently available",
      whatItIs:
        "Custom design and implementation of an HR management system for a customer's own use. This is a software development and implementation engagement, not a BVC-hosted HR product or an employee login service.",
      whatWeProvide: [
        "HR process and data mapping",
        "Employee master and organisation structure design",
        "Core HR module implementation",
        "Integration with customer identity and finance systems",
        "Configuration, testing and handover documentation",
      ],
      targetCustomers: [
        "Organisations replacing manual HR records",
        "Multi-site businesses needing consistent employee data",
        "Teams integrating HR with existing enterprise systems",
      ],
      problemsSolved: [
        "Employee records spread across spreadsheets and files",
        "Inconsistent HR processes between locations",
        "Manual hand-offs between HR and finance",
      ],
      features: [
        "Employee master records",
        "Organisation and department structures",
        "Role-based access",
        "Audit-friendly change history",
        "API-ready integration points",
      ],
      deliverables: [
        "Process and data model document",
        "Configured HRMS build",
        "Integration layer",
        "Administrator and handover documentation",
      ],
      engagementModel:
        "Discovery and process mapping followed by phased configuration and implementation within the customer's own environment. No hosted or subscription model is implied.",
      requirementsNote:
        "Subject to applicable requirements — employee-data permissions and customer confirmation of the operating environment.",
      relatedHref: "/business-domains/technology-software",
      relatedLabel: "Technology & Software domain",
    },
    {
      icon: "Users",
      title: "Employee Management Systems",
      description:
        "Systems that organise employee records, joining and exit workflows and internal HR administration.",
      availability: "Currently available",
      whatItIs:
        "Software built to manage the employee lifecycle inside a customer's organisation, from joining records to role changes and exit hand-offs.",
      whatWeProvide: [
        "Employee lifecycle workflow design",
        "Records and document-checklist implementation",
        "Joining, transfer and exit process configuration",
        "Reporting views for HR administrators",
        "Data import and quality checks",
      ],
      targetCustomers: [
        "HR teams managing frequent role changes",
        "Organisations with distributed locations",
        "Businesses replacing paper-based employee files",
      ],
      problemsSolved: [
        "Incomplete employee records",
        "Unclear joining and exit checklists",
        "No single view of employee status",
      ],
      features: [
        "Employee profile records",
        "Document checklists",
        "Role and department tracking",
        "Status dashboards",
        "Data validation rules",
      ],
      deliverables: [
        "Workflow specification",
        "Configured system build",
        "Data import and validation report",
        "HR administrator guide",
      ],
      engagementModel:
        "Process workshop followed by configuration, data migration support and administrator handover.",
      requirementsNote:
        "Subject to applicable requirements — employee-data permissions and customer approval of workflow rules.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "Calendar",
      title: "Attendance and Leave Management",
      description:
        "Modules for recording attendance, leave requests and approvals within a customer's HR environment.",
      availability: "Under development",
      whatItIs:
        "A software module concept for capturing attendance and managing leave requests with defined approval routes. It is under development and is not presented as a live BVC-operated system.",
      whatWeProvide: [
        "Attendance data model design",
        "Leave policy rule configuration",
        "Request and approval workflow design",
        "Reporting views",
        "Integration points for existing devices or systems",
      ],
      targetCustomers: [
        "Organisations with manual leave tracking",
        "Teams needing consistent approval records",
        "Businesses consolidating attendance data",
      ],
      problemsSolved: [
        "Leave balances maintained by hand",
        "Approvals lost in email or chat",
        "No reliable attendance history for planning",
      ],
      features: [
        "Leave balance views",
        "Approval routing",
        "Attendance records",
        "Exception reporting",
        "Policy-rule configuration",
      ],
      deliverables: [
        "Module design specification",
        "Configured workflow build",
        "Test evidence",
        "Configuration guide",
      ],
      engagementModel:
        "Design and pilot of a module under development; availability is confirmed through a scoped customer engagement rather than a standing product.",
      requirementsNote:
        "Subject to applicable requirements — employee-data permissions and customer confirmation of leave policy rules.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "DollarSign",
      title: "Payroll Management Solutions",
      description:
        "Software for payroll input preparation, approvals and reporting, developed for customer-owned processes.",
      availability: "Under development",
      whatItIs:
        "Payroll workflow software that prepares and validates payroll inputs and records approvals. It does not represent statutory payroll processing, tax filing or regulated payroll services, which are out of scope unless separately confirmed.",
      whatWeProvide: [
        "Payroll input and approval workflow design",
        "Data validation rules",
        "Integration with HR and finance data",
        "Reporting and export layouts",
        "Handover documentation",
      ],
      targetCustomers: [
        "Finance and HR teams coordinating payroll inputs",
        "Organisations preparing payroll data in-house",
        "Businesses connecting HR records to finance systems",
      ],
      problemsSolved: [
        "Manual spreadsheet reconciliation",
        "Untracked approval of payroll inputs",
        "Source data scattered across HR and finance spreadsheets",
      ],
      features: [
        "Input validation",
        "Approval tracking",
        "Export-ready reports",
        "Audit-friendly change records",
        "Configurable data mappings",
      ],
      deliverables: [
        "Workflow and data specification",
        "Configured payroll support module",
        "Validation test evidence",
        "Operations guide",
      ],
      engagementModel:
        "Development engagement scoped to the customer's own approval process. Black Vave does not claim to operate statutory payroll processing or to guarantee payroll accuracy.",
      requirementsNote:
        "Subject to applicable requirements — permissions, customer confirmation of statutory responsibilities and operational setup.",
      relatedHref: "/business-domains/technology-software",
      relatedLabel: "Technology & Software domain",
    },
    {
      icon: "Monitor",
      title: "Employee Self-Service Portals",
      description:
        "Employee-facing portals for approved self-service requests and information access.",
      availability: "Under development",
      whatItIs:
        "A portal concept that lets employees submit approved requests and view their own records inside a customer-controlled environment. It is under development and no live BVC employee login service is offered.",
      whatWeProvide: [
        "Portal information architecture",
        "Request form and approval routing design",
        "Role-based access implementation",
        "Integration with customer HR data",
        "Usability testing support",
      ],
      targetCustomers: [
        "HR teams reducing routine queries",
        "Organisations standardising employee requests",
        "Businesses extending HR systems to employees",
      ],
      problemsSolved: [
        "HR teams handling repetitive employee requests",
        "Inconsistent request formats",
        "Employees without a clear self-service channel",
      ],
      features: [
        "Role-based views",
        "Request forms",
        "Status tracking",
        "Notification hooks",
        "Integration with HR records",
      ],
      deliverables: [
        "Portal design specification",
        "Configured portal build",
        "Integration documentation",
        "Test evidence",
      ],
      engagementModel:
        "Design and build within a customer engagement; no BVC-hosted employee portal is presented as operational.",
      requirementsNote:
        "Subject to applicable requirements — employee-data permissions and customer approval of access rules.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "FileSearch",
      title: "Recruitment and Applicant Tracking Systems",
      description:
        "Planned software for managing requisitions, candidate records and interview workflows.",
      availability: "Planned",
      whatItIs:
        "A planned applicant tracking capability that would support requisition approval, candidate records and interview coordination. No recruitment portal or candidate database is operated by Black Vave at this stage.",
      whatWeProvide: [
        "Requirements and workflow planning",
        "Requisition and candidate data model design",
        "Interview coordination workflow concepts",
        "Reporting design",
        "Feasibility assessment",
      ],
      targetCustomers: [
        "Recruiting teams coordinating multiple openings",
        "Organisations needing structured candidate records",
        "Businesses replacing ad-hoc hiring trackers",
      ],
      problemsSolved: [
        "Candidate information kept in separate inboxes",
        "No clear requisition approval trail",
        "Limited visibility of open roles",
      ],
      features: [
        "Requisition records",
        "Candidate status tracking",
        "Interview scheduling hooks",
        "Approval workflows",
        "Reporting views",
      ],
      deliverables: [
        "Feasibility and scope note",
        "Workflow and data model design",
        "Build roadmap",
        "No operational portal delivered at this stage",
      ],
      engagementModel:
        "Planned capability. Work begins only through a separately scoped customer engagement; no live portal, candidate database or login is provided.",
      requirementsNote:
        "Subject to applicable requirements — data-protection permissions, recruitment requirements and operational setup.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "BarChart3",
      title: "Employee Performance and Appraisal Systems",
      description:
        "Planned software supporting goal setting, review cycles and appraisal records.",
      availability: "Planned",
      whatItIs:
        "A planned system for structured performance reviews and appraisal documentation. It is described as a future capability only; no live performance platform is implied.",
      whatWeProvide: [
        "Review-cycle design",
        "Goal and appraisal record modelling",
        "Feedback workflow concepts",
        "Reporting design",
        "Feasibility assessment",
      ],
      targetCustomers: [
        "HR teams standardising review cycles",
        "Organisations needing consistent appraisal records",
        "Managers running distributed teams",
      ],
      problemsSolved: [
        "Appraisals tracked in inconsistent formats",
        "Review cycles without clear ownership",
        "No consolidated view of performance records",
      ],
      features: [
        "Goal records",
        "Review workflows",
        "Feedback capture",
        "Appraisal history",
        "Management dashboards",
      ],
      deliverables: [
        "Feasibility and scope note",
        "Review workflow design",
        "Build roadmap",
        "No operational platform delivered at this stage",
      ],
      engagementModel:
        "Planned capability, initiated only through a separately scoped customer engagement.",
      requirementsNote:
        "Subject to applicable requirements — employee-data permissions and customer approval of appraisal policy.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
  ],
  services: [
    {
      icon: "Code2",
      title: "IT Manpower Supply",
      description:
        "Technology professionals coordinated against agreed role definitions and engagement terms.",
      availability: "Currently available",
      whatItIs:
        "Coordination of IT personnel for customer-defined roles under an agreed engagement. Individual availability, terms and suitability are confirmed per engagement; no placement or headcount guarantee is implied.",
      whatWeProvide: [
        "Role definition and skill mapping",
        "Candidate coordination and screening support",
        "Interview scheduling assistance",
        "Joining and handover coordination",
        "Engagement documentation",
      ],
      targetCustomers: [
        "Product and IT teams needing defined skills",
        "Enterprises running time-bound technology work",
        "Organisations extending internal delivery capacity",
      ],
      problemsSolved: [
        "Skill gaps against project plans",
        "Slow coordination of role requirements",
        "Unclear engagement terms for contract resources",
      ],
      features: [
        "Role-based matching",
        "Screening coordination",
        "Interview support",
        "Documented engagement scope",
        "Handover checklists",
      ],
      deliverables: [
        "Agreed role profile",
        "Coordinated candidate shortlist",
        "Interview schedule",
        "Joining and handover record",
      ],
      engagementModel:
        "Engagement-scoped coordination against approved roles. No guarantee of immediate availability or placement is provided.",
      requirementsNote:
        "Subject to applicable requirements — registrations, permissions and operational setup must be confirmed before engagement.",
      relatedHref: "/business-domains/technology-software",
      relatedLabel: "Technology & Software domain",
    },
    {
      icon: "Users",
      title: "Non-IT Manpower Supply",
      description:
        "Operational and support personnel coordinated for defined business functions and locations.",
      availability: "Currently available",
      whatItIs:
        "Coordination of non-technology personnel for customer-defined operational roles. Role scope, location and terms are agreed per engagement; no guaranteed employee availability is claimed.",
      whatWeProvide: [
        "Function and role scoping",
        "Candidate coordination",
        "Document and joining checks",
        "Site and reporting hand-offs",
        "Engagement records",
      ],
      targetCustomers: [
        "Operations teams needing defined support roles",
        "Facilities and administration functions",
        "Multi-site businesses with periodic needs",
      ],
      problemsSolved: [
        "Operational roles filled without clear scope",
        "Inconsistent joining documentation",
        "Unclear reporting lines for deployed personnel",
      ],
      features: [
        "Role scoping",
        "Coordinated shortlisting",
        "Joining checklist",
        "Reporting hand-off",
        "Engagement record",
      ],
      deliverables: [
        "Agreed role profile",
        "Coordinated candidate list",
        "Joining documentation",
        "Handover record",
      ],
      engagementModel:
        "Customer-defined role engagement. Availability is confirmed during scoping rather than assumed.",
      requirementsNote:
        "Subject to applicable requirements — registrations, permissions and operational setup must be confirmed before engagement.",
      relatedHref: "/industries/enterprise-organizations",
      relatedLabel: "Enterprise Organizations industry",
    },
    {
      icon: "Briefcase",
      title: "Contract Staffing",
      description:
        "Time-bound staffing support coordinated against a defined contract scope.",
      availability: "Currently available",
      whatItIs:
        "A staffing arrangement for a defined period or deliverable, with scope and reporting agreed before work begins. It is a service engagement, not an employment guarantee.",
      whatWeProvide: [
        "Contract scope definition",
        "Candidate coordination",
        "Onboarding and handover support",
        "Reporting cadence setup",
        "Engagement closure support",
      ],
      targetCustomers: [
        "Teams covering defined delivery periods",
        "Businesses managing project peaks",
        "Organisations needing scoped support without long-term hiring",
      ],
      problemsSolved: [
        "Workloads that exceed current capacity",
        "Unclear contract scope and reporting",
        "Onboarding without a closure plan",
      ],
      features: [
        "Defined contract scope",
        "Reporting cadence",
        "Joining and exit checklists",
        "Documented handover",
      ],
      deliverables: [
        "Contract scope note",
        "Coordinated candidate list",
        "Onboarding record",
        "Closure and handover note",
      ],
      engagementModel:
        "Fixed-period engagement with agreed reporting and closure steps.",
      requirementsNote:
        "Subject to applicable requirements — registrations, permissions and operational setup must be confirmed before engagement.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "Search",
      title: "Permanent Staffing & Recruitment",
      description:
        "Candidate sourcing and screening coordination for approved permanent openings.",
      availability: "Currently available",
      whatItIs:
        "Recruitment support that helps a customer fill an approved permanent role. Black Vave coordinates sourcing and screening; hiring decisions remain with the customer and no placement guarantee is given.",
      whatWeProvide: [
        "Job requirement clarification",
        "Sourcing coordination",
        "Screening support",
        "Interview scheduling",
        "Offer-stage coordination",
      ],
      targetCustomers: [
        "Teams hiring for permanent roles",
        "Organisations without an internal recruiting function",
        "Businesses opening new locations",
      ],
      problemsSolved: [
        "Open roles without a structured sourcing process",
        "Inconsistent screening criteria",
        "Unclear interview coordination",
      ],
      features: [
        "Requirement clarification",
        "Sourcing coordination",
        "Screening notes",
        "Interview scheduling",
        "Status tracking",
      ],
      deliverables: [
        "Agreed role brief",
        "Coordinated candidate list",
        "Interview schedule",
        "Closure note",
      ],
      engagementModel:
        "Engagement against an approved opening. No hire guarantee is offered.",
      requirementsNote:
        "Subject to applicable requirements — recruitment registrations, permissions and operational setup must be confirmed before engagement.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "Clock",
      title: "Temporary and Project-Based Staffing",
      description:
        "Short-duration staffing support aligned to a defined project or seasonal need.",
      availability: "Currently available",
      whatItIs:
        "Workforce coordination for a specific, time-limited requirement. Scope and end date are agreed up front; availability is confirmed per engagement rather than assumed.",
      whatWeProvide: [
        "Requirement and duration scoping",
        "Candidate coordination",
        "Joining and reporting setup",
        "Progress check-ins",
        "Closure handover",
      ],
      targetCustomers: [
        "Project teams with fixed timelines",
        "Businesses with seasonal demand",
        "Organisations covering leave or peak periods",
      ],
      problemsSolved: [
        "Short-term capacity gaps",
        "Unclear end date for temporary support",
        "Handover without a closure plan",
      ],
      features: [
        "Defined duration",
        "Scoped role",
        "Reporting setup",
        "Check-in cadence",
        "Closure checklist",
      ],
      deliverables: [
        "Scoped requirement note",
        "Coordinated candidate list",
        "Joining record",
        "Closure note",
      ],
      engagementModel:
        "Time-bound engagement with agreed start and end dates.",
      requirementsNote:
        "Subject to applicable requirements — registrations, permissions and operational setup must be confirmed before engagement.",
      relatedHref: "/industries/professional-services",
      relatedLabel: "Professional Services industry",
    },
    {
      icon: "Network",
      title: "Dedicated Employee and Workforce Deployment",
      description:
        "Planned model for a dedicated, customer-directed workforce arrangement.",
      availability: "Under development",
      whatItIs:
        "A deployment model under development in which an agreed workforce works under customer direction for a defined period. No standing pool of employees or deployment capacity is claimed.",
      whatWeProvide: [
        "Operating-model design",
        "Role and governance definition",
        "Joining and reporting process design",
        "Handover planning",
        "Feasibility assessment",
      ],
      targetCustomers: [
        "Organisations needing a dedicated team for a defined programme",
        "Businesses standardising workforce deployment",
        "Multi-site operations with recurring needs",
      ],
      problemsSolved: [
        "Ad-hoc deployment without clear governance",
        "Undefined reporting lines",
        "No repeatable joining or exit process",
      ],
      features: [
        "Dedicated team structure",
        "Governance definition",
        "Reporting cadence",
        "Joining and exit process",
        "Handover plan",
      ],
      deliverables: [
        "Operating-model note",
        "Governance and role design",
        "Process checklists",
        "Deployment plan",
      ],
      engagementModel:
        "Under development; initiated only after operational setup and applicable permissions are confirmed.",
      requirementsNote:
        "Subject to applicable requirements — registrations, permissions and operational setup must be confirmed before engagement.",
      relatedHref: "/industries/enterprise-organizations",
      relatedLabel: "Enterprise Organizations industry",
    },
    {
      icon: "SearchCode",
      title: "Technical Recruitment",
      description:
        "Recruitment coordination for defined technical roles and skill sets.",
      availability: "Currently available",
      whatItIs:
        "Technical hiring support focused on roles with specific skill requirements. Screening criteria are agreed with the customer; no guarantee of candidate availability or successful hire is provided.",
      whatWeProvide: [
        "Technical role and skill mapping",
        "Sourcing coordination",
        "Screening support against agreed criteria",
        "Interview scheduling",
        "Closure coordination",
      ],
      targetCustomers: [
        "Engineering and IT teams hiring specialists",
        "Product teams with defined skill needs",
        "Organisations hiring for niche technical roles",
      ],
      problemsSolved: [
        "Technical roles open without clear skill criteria",
        "Slow screening cycles",
        "Inconsistent interview coordination",
      ],
      features: [
        "Skill mapping",
        "Criteria-aligned screening",
        "Sourcing coordination",
        "Interview scheduling",
        "Status tracking",
      ],
      deliverables: [
        "Agreed technical role brief",
        "Coordinated candidate list",
        "Interview schedule",
        "Closure note",
      ],
      engagementModel:
        "Engagement against approved technical openings. No hire guarantee is offered.",
      requirementsNote:
        "Subject to applicable requirements — recruitment permissions and operational setup must be confirmed before engagement.",
      relatedHref: "/business-domains/technology-software",
      relatedLabel: "Technology & Software domain",
    },
    {
      icon: "Boxes",
      title: "Bulk Hiring and Workforce Recruitment",
      description:
        "Planned coordinated recruitment for multiple roles within a defined hiring window.",
      availability: "Under development",
      whatItIs:
        "A higher-volume recruitment coordination capability under development. It is not presented as an active service with guaranteed delivery capacity or hire outcomes.",
      whatWeProvide: [
        "Hiring plan and role grouping",
        "Process and workflow design",
        "Screening coordination model",
        "Reporting design",
        "Feasibility assessment",
      ],
      targetCustomers: [
        "Organisations opening multiple roles",
        "Teams planning a phased hiring programme",
        "Businesses standardising high-volume hiring",
      ],
      problemsSolved: [
        "Multiple openings handled inconsistently",
        "No shared view of hiring progress",
        "Unclear ownership across roles",
      ],
      features: [
        "Role grouping",
        "Shared process",
        "Progress reporting",
        "Screening coordination",
        "Status views",
      ],
      deliverables: [
        "Hiring plan",
        "Process design",
        "Reporting template",
        "Feasibility note",
      ],
      engagementModel:
        "Under development; offered only once operational capacity and applicable permissions are confirmed. No volume or delivery-time guarantee is given.",
      requirementsNote:
        "Subject to applicable requirements — registrations, permissions and operational setup must be confirmed before engagement.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "Compass",
      title: "HR Consulting Services",
      description:
        "Practical advisory support on HR processes and operating workflows.",
      availability: "Currently available",
      whatItIs:
        "Business advisory on people operations. It is not legal, regulatory or statutory advice, and any compliance determination remains with the customer's own advisers.",
      whatWeProvide: [
        "Current-state process review",
        "Option recommendations",
        "Implementation guidance",
        "Document templates",
        "Follow-up review",
      ],
      targetCustomers: [
        "Growing organisations formalising HR practices",
        "Teams reviewing people operations",
        "Businesses preparing for internal change",
      ],
      problemsSolved: [
        "HR practices that grew without documentation",
        "Unclear process ownership",
        "Inconsistent implementation across teams",
      ],
      features: [
        "Process review",
        "Recommendation options",
        "Template documents",
        "Implementation support",
        "Follow-up checkpoints",
      ],
      deliverables: [
        "Current-state summary",
        "Recommendation note",
        "Process templates",
        "Follow-up review notes",
      ],
      engagementModel:
        "Time-boxed advisory engagement with agreed scope and follow-up. Not legal or regulatory advice.",
      relatedHref: "/services/digital-transformation",
      relatedLabel: "Digital Transformation service",
    },
    {
      icon: "FileText",
      title: "HR Policy and Process Consulting",
      description:
        "Support for drafting and structuring HR policies and repeatable processes.",
      availability: "Currently available",
      whatItIs:
        "Advisory and documentation work that turns approved management decisions into clear internal policies and processes. Legal review remains the customer's responsibility.",
      whatWeProvide: [
        "Policy structure design",
        "Process mapping",
        "Plain-language drafting",
        "Review and revision rounds",
        "Communication templates",
      ],
      targetCustomers: [
        "Organisations formalising internal policies",
        "HR teams standardising processes",
        "Businesses updating documentation after change",
      ],
      problemsSolved: [
        "Policies that are unclear or out of date",
        "Processes dependent on individuals",
        "Inconsistent communication of changes",
      ],
      features: [
        "Policy templates",
        "Process maps",
        "Review cycles",
        "Communication drafts",
        "Version notes",
      ],
      deliverables: [
        "Policy drafts",
        "Process documents",
        "Revision record",
        "Communication template",
      ],
      engagementModel:
        "Fixed-scope documentation engagement with customer review rounds. Not a legal or statutory compliance service.",
      relatedHref: "/solutions#enterprise-workflow-platforms",
      relatedLabel: "Enterprise Workflow Platforms solution",
    },
    {
      icon: "GitBranch",
      title: "Recruitment Process Consulting",
      description:
        "Advisory on structuring hiring workflows, ownership and decision points.",
      availability: "Currently available",
      whatItIs:
        "Consulting that maps the customer's hiring process and recommends clearer roles, stages and decision points. It does not recruit on the customer's behalf unless a separate staffing engagement is agreed.",
      whatWeProvide: [
        "Hiring process mapping",
        "Role and ownership definition",
        "Stage and approval design",
        "Template documents",
        "Measurement suggestions",
      ],
      targetCustomers: [
        "Teams with inconsistent hiring practices",
        "HR functions formalising recruitment",
        "Organisations hiring across multiple departments",
      ],
      problemsSolved: [
        "Unclear ownership between sourcing and hiring",
        "Unstructured interview stages",
        "No consistent decision record",
      ],
      features: [
        "Process map",
        "Ownership matrix",
        "Stage definitions",
        "Templates",
        "Reporting suggestions",
      ],
      deliverables: [
        "Process map",
        "Ownership matrix",
        "Stage and template pack",
        "Recommendation note",
      ],
      engagementModel:
        "Time-boxed consulting engagement; execution remains a separate recruitment or staffing engagement.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "Target",
      title: "Workforce Planning and Management",
      description:
        "Advisory support for workforce planning, role structure and capacity reviews.",
      availability: "Currently available",
      whatItIs:
        "Planning support that helps organisations align roles and capacity with approved business plans. It does not provide placement guarantees or committed headcount.",
      whatWeProvide: [
        "Current workforce review",
        "Role and capacity mapping",
        "Scenario planning support",
        "Planning templates",
        "Management reporting design",
      ],
      targetCustomers: [
        "Teams planning growth or restructuring",
        "Operations leaders reviewing capacity",
        "HR functions supporting business planning",
      ],
      problemsSolved: [
        "Hiring decisions without a capacity view",
        "Unclear role structure",
        "Planning based on outdated information",
      ],
      features: [
        "Workforce inventory",
        "Capacity mapping",
        "Scenario templates",
        "Role structure views",
        "Planning reports",
      ],
      deliverables: [
        "Workforce review",
        "Capacity and role map",
        "Planning template",
        "Recommendation note",
      ],
      engagementModel:
        "Workshop-based planning engagement with agreed scenarios and follow-up.",
      relatedHref: "/industries/startups-smes",
      relatedLabel: "Startups & SMEs industry",
    },
    {
      icon: "Gauge",
      title: "Employee Performance Management Consulting",
      description:
        "Planned advisory support for review cycles and performance frameworks.",
      availability: "Under development",
      whatItIs:
        "A consulting capability under development that would help design review cycles and performance frameworks. No assessment service or guaranteed outcome is offered.",
      whatWeProvide: [
        "Review-cycle design concepts",
        "Framework option review",
        "Documentation templates",
        "Feasibility assessment",
        "Implementation planning",
      ],
      targetCustomers: [
        "HR teams designing review cycles",
        "Managers needing consistent review structures",
        "Organisations revising performance frameworks",
      ],
      problemsSolved: [
        "Review cycles without a clear framework",
        "Inconsistent documentation",
        "Unclear manager responsibilities",
      ],
      features: [
        "Cycle design",
        "Framework options",
        "Template documents",
        "Implementation plan",
        "Review checkpoints",
      ],
      deliverables: [
        "Feasibility note",
        "Cycle design",
        "Template pack",
        "Implementation plan",
      ],
      engagementModel:
        "Under development; offered only through a separately scoped engagement after internal review.",
      requirementsNote:
        "Subject to applicable requirements — employee-data permissions and customer approval of appraisal policy.",
      relatedHref: "/solutions#hr-workforce-solutions",
      relatedLabel: "HR & Workforce Solutions",
    },
    {
      icon: "LifeBuoy",
      title: "HR Operations Support",
      description:
        "Coordinated support for routine HR administration and process hand-offs.",
      availability: "Currently available",
      whatItIs:
        "Support for repeatable HR administrative activities under customer-approved processes. Black Vave does not make statutory determinations or act as an employer of record.",
      whatWeProvide: [
        "Process checklist design",
        "Routine coordination support",
        "Record and document handling",
        "Status reporting",
        "Handover documentation",
      ],
      targetCustomers: [
        "Small HR teams needing process support",
        "Organisations standardising administration",
        "Teams coordinating multi-step hand-offs",
      ],
      problemsSolved: [
        "Routine HR tasks without a checklist",
        "Documents kept in separate locations",
        "Unclear status of pending requests",
      ],
      features: [
        "Process checklists",
        "Document handling",
        "Status tracking",
        "Reporting views",
        "Handover notes",
      ],
      deliverables: [
        "Process checklist",
        "Coordination record",
        "Status report",
        "Handover note",
      ],
      engagementModel:
        "Agreed support scope with defined activities and reporting cadence; statutory decisions remain with the customer.",
      relatedHref: "/services/enterprise-applications",
      relatedLabel: "Enterprise Applications service",
    },
  ],
  useCases: [
    {
      icon: "TrendingUp",
      title: "Scaling a Delivery Team",
      description:
        "Coordinate hiring and onboarding when project demand grows faster than internal capacity.",
    },
    {
      icon: "Calendar",
      title: "Seasonal or Project-Based Staffing",
      description:
        "Bring in defined workforce support for time-bound operational requirements.",
    },
    {
      icon: "Layers",
      title: "Consolidating HR Operations",
      description:
        "Bring fragmented HR records, approvals and payroll hand-offs into a clearer process.",
    },
  ],
  relatedServices: [
    "software-engineering",
    "digital-transformation",
    "enterprise-applications",
    "data-analytics",
  ],
  relatedIndustries: [
    "enterprise-organizations",
    "professional-services",
    "education",
    "startups-smes",
  ],
  seoTitle: "HR & Workforce Business Domain",
  seoDescription:
    "Detailed Black Vave HR and workforce offerings: IT and non-IT manpower supply, contract and permanent staffing, technical and bulk hiring, HR consulting, HRMS software development, payroll support and workforce systems.",
};
