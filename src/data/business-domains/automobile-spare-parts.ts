import type { BusinessDomain } from "./types";

export const automobileSpareParts: BusinessDomain = {
  slug: "automobile-spare-parts",
  title: "Automobile & Spare Parts",
  category: "Automobile & Spare Parts",
  shortDescription:
    "Vehicle buying and selling support, brokerage coordination and new or used spare-part enquiries — without live listings or inventory.",
  fullDescription:
    "This domain brings together vehicle buying and selling support, brokerage coordination and new and used automobile spare-part enquiries. No vehicle listings, inventory, prices or marketplace functionality are presented. Every engagement is handled as a scoped enquiry subject to availability and applicable requirements.",
  icon: "Store",
  status: "Subject to confirmation",
  scopeNote:
    "No active marketplace, stock catalogue or pricing is published. Vehicle and spare-part activities are enquiry-led and subject to confirmation; no brokerage licence, certification or dealer authorisation is claimed.",
  products: [
    {
      icon: "Store",
      title: "New Vehicle Buying & Selling",
      description:
        "Enquiry-led support for new vehicle transactions; no model catalogue or pricing is published.",
      status: "Subject to confirmation",
    },
    {
      icon: "RefreshCw",
      title: "Used Vehicle Buying & Selling",
      description:
        "Enquiry-led used-vehicle coordination subject to inspection, documentation and availability.",
      status: "Subject to confirmation",
    },
    {
      icon: "Boxes",
      title: "New Automobile Spare Parts",
      description:
        "New spare-part sourcing enquiries handled against agreed part requirements.",
      status: "Planned offering",
    },
    {
      icon: "Wrench",
      title: "Used Automobile Spare Parts",
      description:
        "Used spare-part enquiries subject to condition checks and availability; no stock list is claimed.",
      status: "Planned offering",
    },
    {
      icon: "Briefcase",
      title: "Vehicle Brokerage Services",
      description:
        "Coordination support between buyers and sellers within a clearly defined engagement.",
      status: "Subject to confirmation",
    },
    {
      icon: "Building2",
      title: "Automobile Business Support",
      description:
        "Process, documentation and coordination support for automobile-related businesses.",
      status: "Subject to confirmation",
    },
  ],
  services: [
    {
      icon: "Search",
      title: "Vehicle Sourcing Coordination",
      description:
        "Requirement capture and sourcing coordination for an agreed vehicle enquiry.",
    },
    {
      icon: "FileText",
      title: "Inspection & Documentation Support",
      description:
        "Coordination of inspection records and transaction documentation within the agreed scope.",
    },
    {
      icon: "Boxes",
      title: "Spare-Part Sourcing Enquiries",
      description:
        "Part-matching and supplier coordination based on client-provided specifications.",
    },
    {
      icon: "Users",
      title: "Dealer & Supplier Coordination",
      description:
        "Structured communication between relevant counterparties during an enquiry.",
    },
    {
      icon: "ListChecks",
      title: "Transaction Process Support",
      description:
        "Step-by-step coordination of the agreed transaction workflow and records.",
    },
    {
      icon: "LayoutDashboard",
      title: "Automobile Business Process Support",
      description:
        "Operational process and record-keeping support for automobile businesses.",
    },
  ],
  useCases: [
    {
      icon: "Store",
      title: "Vehicle Purchase or Sale Enquiry",
      description:
        "Discuss a vehicle requirement without assuming any listed inventory or fixed price.",
    },
    {
      icon: "Wrench",
      title: "Spare-Part Sourcing",
      description:
        "Coordinate new or used part enquiries against a defined specification.",
    },
    {
      icon: "Briefcase",
      title: "Dealer and Brokerage Coordination",
      description:
        "Support structured coordination between counterparties in an automobile transaction.",
    },
  ],
  relatedServices: ["digital-transformation", "data-analytics"],
  relatedIndustries: [
    "manufacturing",
    "retail-ecommerce",
    "professional-services",
  ],
  seoTitle: "Automobile & Spare Parts Business Domain",
  seoDescription:
    "Explore Black Vave's automobile and spare parts domain: vehicle buying and selling enquiries, brokerage support and spare-part sourcing, with no live listings or inventory.",
};
