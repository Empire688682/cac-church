export const siteConfig = {
  name: "Christ Apostolic Church",
  shortName: "CAC",
  tagline: "A place of faith, family & transformation.",
  description:
    "Christ Apostolic Church — Building lives through faith, fellowship, and the Word of God.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  churchAddress: "CAC Headquarters, Ile-Ife, Osun State, Nigeria",
  serviceTimes: [
    "Sundays 7:00 AM & 10:30 AM",
    "Wednesdays 6:00 PM — Bible Study",
    "Fridays 6:00 PM — Prayer Night",
    "1st Saturdays 7:00 AM — Special Prayers",
  ],
  contactEmail: "info@cacchurch.ng",
  contactPhone: "+234 802 000 0000",
  socialLinks: {
    youtube:   "https://youtube.com",
    facebook:  "https://facebook.com",
    instagram: "https://instagram.com",
    whatsapp:  "https://wa.me/2348020000000",
  },
};

export type PortalRole =
  | "youth"
  | "mothers"
  | "fathers"
  | "workers"
  | "children"
  | "executives"
  | "admin";

export interface PortalCfg {
  label: string;
  plural: string;
  ageRange: string;
  icon: string;
  emoji: string;
  color: string;
  bgFrom: string;
  bgTo: string;
  description: string;
}

export const portalConfig: Record<PortalRole, PortalCfg> = {
  youth: {
    label: "Youth",
    plural: "Youth",
    ageRange: "Ages 13–35",
    icon: "🔥",
    emoji: "🔥",
    color: "#DC2626",
    bgFrom: "#DC2626",
    bgTo: "#F97316",
    description: "Dynamic, Spirit-filled, purpose-driven young believers.",
  },
  mothers: {
    label: "Mothers",
    plural: "Mothers",
    ageRange: "Adult Women",
    icon: "🌸",
    emoji: "🌸",
    color: "#DB2777",
    bgFrom: "#DB2777",
    bgTo: "#A855F7",
    description: "Women of grace, prayer and godly influence.",
  },
  fathers: {
    label: "Fathers",
    plural: "Fathers",
    ageRange: "Adult Men",
    icon: "🛡️",
    emoji: "🛡️",
    color: "#1D4ED8",
    bgFrom: "#1D4ED8",
    bgTo: "#0891B2",
    description: "Men standing firm as pillars of faith and family.",
  },
  workers: {
    label: "Workers",
    plural: "Workers",
    ageRange: "All Ages",
    icon: "⚙️",
    emoji: "⚙️",
    color: "#047857",
    bgFrom: "#047857",
    bgTo: "#0891B2",
    description: "Dedicated servants building the body of Christ.",
  },
  children: {
    label: "Children",
    plural: "Children",
    ageRange: "Ages 3–12",
    icon: "🌟",
    emoji: "🌟",
    color: "#D97706",
    bgFrom: "#D97706",
    bgTo: "#F59E0B",
    description: "Little stars growing in wisdom and the knowledge of God.",
  },
  executives: {
    label: "Executives",
    plural: "Executives",
    ageRange: "Leadership",
    icon: "👑",
    emoji: "👑",
    color: "#7C3AED",
    bgFrom: "#7C3AED",
    bgTo: "#1D4ED8",
    description: "Church leadership overseeing ministry and operations.",
  },
  admin: {
    label: "Admin",
    plural: "Administrators",
    ageRange: "System",
    icon: "⚡",
    emoji: "⚡",
    color: "#0A1628",
    bgFrom: "#0A1628",
    bgTo: "#1A3A6B",
    description: "Platform administrators with full system access.",
  },
};

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: string;
  badge?: string;
}

export function getPortalNav(role: PortalRole): SidebarNavItem[] {
  const base = `/portal/${role}`;
  const items: SidebarNavItem[] = [
    { label: "Dashboard",      href: base,                      icon: "LayoutDashboard" },
    { label: "Contributions",  href: `${base}/contributions`,   icon: "CreditCard" },
    { label: "Attendance",     href: `${base}/attendance`,      icon: "CalendarCheck" },
    { label: "Announcements",  href: `${base}/announcements`,   icon: "Bell", badge: "3" },
    { label: "Events",         href: `${base}/events`,          icon: "Calendar" },
    { label: "Sermons",        href: `${base}/sermons`,         icon: "Headphones" },
    { label: "Welfare",        href: `${base}/welfare`,         icon: "Heart" },
    { label: "Documents",      href: `${base}/documents`,       icon: "FileText" },
  ];

  if (role === "executives" || role === "admin") {
    items.push({ label: "Members",   href: `${base}/members`,   icon: "Users" });
    items.push({ label: "Reports",   href: `${base}/reports`,   icon: "BarChart3" });
  }
  if (role === "admin") {
    items.push({ label: "CMS",       href: `${base}/cms`,      icon: "LayoutTemplate", badge: "NEW" });
    items.push({ label: "Settings",  href: `${base}/settings`, icon: "Settings" });
  }
  return items;
}

export const contributionTypes = {
  tithe:          { label: "Tithe",            recurring: true,  icon: "🙏" },
  offering:       { label: "Sunday Offering",  recurring: true,  icon: "💛" },
  building_fund:  { label: "Building Fund",    recurring: false, icon: "🏛️" },
  welfare:        { label: "Welfare Fund",     recurring: false, icon: "❤️" },
  thanksgiving:   { label: "Thanksgiving",     recurring: false, icon: "🎉" },
  special:        { label: "Special",          recurring: false, icon: "⭐" },
  dues:           { label: "Group Dues",       recurring: true,  icon: "📋" },
} as const;

export type ContributionType = keyof typeof contributionTypes;

export const welfareCategories = [
  "Medical Assistance",
  "Educational Support",
  "Bereavement",
  "Unemployment Support",
  "Emergency Relief",
  "Business Startup",
] as const;
