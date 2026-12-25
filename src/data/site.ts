export const SITE = {
  name: "Unique Solutions",
  domain: "uniquesolutions.dpdns.org",
  url: "https://uniquesolutions.dpdns.org",
  supportEmail: "support@uniquesolutions.dpdns.org",
  hrEmail: "hr@uniquesolutions.dpdns.org",
  phonePlaceholder: "[+91 95458 52563]",
  addressPlaceholder: "[ Kuruli phata, near union bank Kurali Chakan Pune Maharashtra 410501 Kurali, Chakan, Maharashtra 410501 ]",
  businessHours: "Mon–Sat, 9:30 AM – 6:30 PM IST",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Internships", href: "#internships" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "code" | "chart" | "network" | "cctv" | "laptop" | "compass";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Custom web applications, business software, automation tools, and ongoing maintenance.",
    icon: "code",
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    description:
      "Business reporting, data cleaning, dashboards, and actionable insights for decision-making.",
    icon: "chart",
  },
  {
    id: "networking",
    title: "Network Configuration, Installation & Management",
    description:
      "Office LAN/WAN setup, router and switch configuration, Wi-Fi coverage, troubleshooting, and ongoing network management.",
    icon: "network",
  },
  {
    id: "cctv",
    title: "CCTV & Camera Installation & Configuration",
    description:
      "HD/IP security camera installation, DVR/NVR setup, and remote mobile viewing configuration for homes, offices, and shops.",
    icon: "cctv",
  },
  {
    id: "laptop-computer",
    title: "Laptop & Computer Sales & Repair",
    description:
      "Buying and selling new/refurbished laptops and desktops, hardware diagnostics, component upgrades, and OS/software repair.",
    icon: "laptop",
  },
  {
    id: "it-consultancy",
    title: "IT Consultancy",
    description:
      "Practical technology advisory, infrastructure planning, and cost-effective IT procurement guidance for growing organizations.",
    icon: "compass",
  },
];

export const SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  "Internships",
  "Other",
] as const;

export const TRUST_HIGHLIGHTS = [
  "End-to-End IT Partner",
  "On-Site & Remote Support",
  "Hardware & Software Expertise",
  "Industry Internships",
] as const;

export const INTERNSHIP_TRACKS = [
  {
    title: "Software Development",
    description:
      "Work on web applications, frontend/backend modules, debugging, and real project workflows.",
  },
  {
    title: "Data Analysis",
    description:
      "Practice data cleaning, reporting spreadsheets, dashboard creation, and insight presentation.",
  },
  {
    title: "Networking",
    description:
      "Gain hands-on exposure to LAN/WAN cabling, routers, switches, Wi-Fi setup, and diagnostics.",
  },
  {
    title: "IT Support",
    description:
      "Learn hardware assembly, OS installation, troubleshooting, and day-to-day user support.",
  },
] as const;

export const WORKING_PRINCIPLES = [
  {
    title: "Transparent Pricing",
    description:
      "Clear estimates before work begins, with straightforward quotes for both hardware and services.",
  },
  {
    title: "Practical Solutions",
    description:
      "Recommendations matched to your actual requirements and budget—without unnecessary complexity.",
  },
  {
    title: "Timely Support",
    description:
      "Dependable on-site and remote assistance focused on keeping your systems running smoothly.",
  },
] as const;
