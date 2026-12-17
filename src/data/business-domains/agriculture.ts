import type { BusinessDomain } from "./types";

export const agriculture: BusinessDomain = {
  slug: "agriculture",
  title: "Agriculture",
  category: "Agriculture",
  shortDescription:
    "Agricultural services, inputs and equipment support alongside AgriTech software, with physical trading presented subject to confirmation.",
  fullDescription:
    "This domain covers agricultural business support and AgriTech software. Physical agricultural products, seeds and inputs trading and farm equipment services are presented as enquiries subject to business arrangements and applicable licences; they are not represented as active inventory or operational trade. Technology solutions we build for agriculture are documented on the existing Agriculture industry page and linked below.",
  icon: "Leaf",
  status: "Subject to confirmation",
  scopeNote:
    "Agricultural software and technology work is documented on the existing Agriculture industry page. Physical product buying and selling and machinery services are listed as planned or subject-to-confirmation enquiries only; no stock, pricing or active marketplace is claimed.",
  products: [
    {
      icon: "Leaf",
      title: "Agricultural Services",
      description:
        "Agricultural business support coordinated around an agreed scope and local requirements.",
      status: "Subject to confirmation",
    },
    {
      icon: "ShoppingBag",
      title: "Agricultural Products Buying & Selling",
      description:
        "Enquiry-led buying and selling support for agricultural produce; no stock or prices are published.",
      status: "Planned offering",
    },
    {
      icon: "Boxes",
      title: "Seeds and Agricultural Inputs Trading",
      description:
        "Input sourcing and coordination enquiries, subject to supplier arrangements and applicable approvals.",
      status: "Planned offering",
    },
    {
      icon: "Wrench",
      title: "Farm Equipment and Machinery Services",
      description:
        "Equipment service coordination and support enquiries; no operating fleet or service network is claimed.",
      status: "Subject to confirmation",
    },
    {
      icon: "Cpu",
      title: "AgriTech Software Solutions",
      description:
        "Software for farm operations, supplier workflows and agri-business data. Sector technology detail is linked below.",
      status: "Enquiries welcome",
    },
    {
      icon: "Briefcase",
      title: "Agricultural Business Support",
      description:
        "Process, documentation and coordination support for agricultural businesses.",
      status: "Subject to confirmation",
    },
  ],
  services: [
    {
      icon: "FileText",
      title: "Agri-business Process Advisory",
      description:
        "Practical guidance on operational processes, records and coordination workflows.",
    },
    {
      icon: "Users",
      title: "Supplier & Buyer Coordination Support",
      description:
        "Enquiry-led coordination between producers, suppliers and buyers within an agreed scope.",
    },
    {
      icon: "LayoutDashboard",
      title: "Farm Operations Software Enablement",
      description:
        "Implementation support for applications covering fields, inputs, inventories and activities.",
    },
    {
      icon: "Wrench",
      title: "Equipment Service Coordination",
      description:
        "Scheduling and documentation support for equipment-related service enquiries.",
    },
    {
      icon: "BarChart3",
      title: "Agri Data Reporting",
      description:
        "Reporting views for operational data supplied by the business.",
    },
    {
      icon: "Plug",
      title: "Technology Integration for Agri Businesses",
      description:
        "Connection of existing systems, data sources and field-facing tools.",
    },
  ],
  useCases: [
    {
      icon: "Cpu",
      title: "AgriTech Software Delivery",
      description:
        "Build or extend software for farm operations and agricultural business workflows.",
    },
    {
      icon: "Boxes",
      title: "Input and Produce Coordination",
      description:
        "Coordinate buying, selling and input enquiries without implying live inventory.",
    },
    {
      icon: "BarChart3",
      title: "Agri-business Visibility",
      description:
        "Bring operational records and reporting into a clearer, more usable structure.",
    },
  ],
  relatedServices: [
    "software-engineering",
    "data-analytics",
    "digital-transformation",
  ],
  relatedIndustries: ["agriculture", "enterprise-organizations", "startups-smes"],
  seoTitle: "Agriculture Business Domain",
  seoDescription:
    "Explore Black Vave's agriculture domain: agricultural business support, input and equipment enquiries, and AgriTech software, with physical activities subject to confirmation.",
};
