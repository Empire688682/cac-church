// ============================================================
// CORE TYPES — CAC Church Management Platform
// ============================================================

export type PortalRole =
  | "youth"
  | "mothers"
  | "fathers"
  | "workers"
  | "children"
  | "executives"
  | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: PortalRole;
  avatar?: string;
  initials: string;
  memberSince: string;
  address?: string;
  occupation?: string;
  isActive: boolean;
  attendanceRate: number; // percentage
}

export interface Contribution {
  id: string;
  userId: string;
  userName: string;
  type: string;
  typeLabel: string;
  amount: number; // in kobo (NGN * 100)
  date: string; // ISO
  reference: string;
  notes?: string;
  receiptUrl?: string;
  verified: boolean;
  group: PortalRole;
  title?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string; // ISO
  serviceType: "Sunday Morning" | "Sunday Evening" | "Bible Study" | "Prayer Night" | "Special";
  checkedInAt?: string;
  method: "QR" | "Manual" | "Online";
  present: boolean;
  group: PortalRole;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  priority: "urgent" | "high" | "normal" | "low";
  category: "General" | "Event" | "Finance" | "Prayer" | "Notice";
  publishedAt: string; // ISO
  expiresAt?: string;
  targetGroups: PortalRole[] | "all";
  authorName: string;
  authorRole: string;
  isRead?: boolean;
}

export interface ChurchEvent {
  id: string;
  title: string;
  description: string;
  date: string; // ISO
  endDate?: string;
  time: string;
  venue: string;
  category: "Service" | "Programme" | "Conference" | "Outreach" | "Social" | "Training";
  targetGroups: PortalRole[] | "all";
  rsvpCount: number;
  maxAttendees?: number;
  coverImage?: string;
  isRsvped?: boolean;
}

export interface Sermon {
  id: string;
  title: string;
  preacher: string;
  date: string;
  duration: string; // "45:23"
  topic: string;
  series?: string;
  audioUrl?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  description: string;
  scriptureRef: string;
  listenCount: number;
  tags: string[];
}

export interface WelfareRequest {
  id: string;
  userId: string;
  userName: string;
  category: string;
  amount: number;
  description: string;
  status: "pending" | "approved" | "disbursed" | "rejected";
  submittedAt: string;
  processedAt?: string;
  notes?: string;
  group: PortalRole;
}

export interface WelfareFund {
  balance: number;
  totalContributed: number;
  totalDisbursed: number;
  pendingRequests: number;
}

export interface Document {
  id: string;
  title: string;
  description: string;
  category: "Constitution" | "Form" | "Bulletin" | "Report" | "Policy" | "Certificate";
  fileType: "pdf" | "docx" | "xlsx" | "jpg";
  fileSize: string; // "2.4 MB"
  uploadedAt: string;
  uploadedBy: string;
  downloadUrl?: string;
  targetGroups: PortalRole[] | "all";
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: "announcement" | "contribution" | "attendance" | "welfare" | "event" | "system";
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface DashboardStats {
  totalContributed: number;
  thisMonthContribution: number;
  attendanceRate: number;
  eventsAttended: number;
  welfareBalance: number;
  memberCount?: number;
}

export interface MonthlyContribution {
  month: string; // "Jan"
  amount: number;
}

export interface WeeklyAttendance {
  week: string; // "W1"
  percentage: number;
  count: number;
}
