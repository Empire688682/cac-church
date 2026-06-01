// ============================================================
// MOCK DATA — Realistic Nigerian CAC Church Data
// ============================================================
import type {
  User, Contribution, AttendanceRecord, Announcement,
  ChurchEvent, Sermon, WelfareRequest, WelfareFund,
  Document, Notification, MonthlyContribution, WeeklyAttendance,
  DashboardStats,
} from "@/types";
import type { PortalRole } from "@/config/site";

// ─── USERS ────────────────────────────────────────────────────
export const mockUsers: User[] = [
  { id: "u1",  name: "Adebayo Olamide",    email: "adebayo@example.com",   role: "youth",      initials: "AO", memberSince: "2019-03-15", isActive: true,  attendanceRate: 87, occupation: "Software Engineer"     },
  { id: "u2",  name: "Ngozi Chidinma",     email: "ngozi@example.com",     role: "mothers",    initials: "NC", memberSince: "2015-08-20", isActive: true,  attendanceRate: 92, occupation: "Nurse"                  },
  { id: "u3",  name: "Emeka Okonkwo",      email: "emeka@example.com",     role: "fathers",    initials: "EO", memberSince: "2012-01-10", isActive: true,  attendanceRate: 78, occupation: "Business Owner"         },
  { id: "u4",  name: "Bisi Adeleke",       email: "bisi@example.com",      role: "workers",    initials: "BA", memberSince: "2017-06-05", isActive: true,  attendanceRate: 95, occupation: "Teacher"                },
  { id: "u5",  name: "Tunde Fashola",      email: "tunde@example.com",     role: "executives", initials: "TF", memberSince: "2008-11-22", isActive: true,  attendanceRate: 96, occupation: "Pastor"                 },
  { id: "u6",  name: "Amara Eze",          email: "amara@example.com",     role: "youth",      initials: "AE", memberSince: "2021-04-18", isActive: true,  attendanceRate: 73, occupation: "Student"                },
  { id: "u7",  name: "Funmilayo Bakare",   email: "funmi@example.com",     role: "mothers",    initials: "FB", memberSince: "2014-02-28", isActive: true,  attendanceRate: 89, occupation: "Accountant"             },
  { id: "u8",  name: "Kehinde Adesanya",   email: "kehinde@example.com",   role: "fathers",    initials: "KA", memberSince: "2010-07-14", isActive: true,  attendanceRate: 82, occupation: "Civil Servant"          },
  { id: "u9",  name: "Chiamaka Obiora",    email: "chiamaka@example.com",  role: "youth",      initials: "CO", memberSince: "2022-09-01", isActive: true,  attendanceRate: 68, occupation: "Medical Student"        },
  { id: "u10", name: "Admin User",         email: "admin@cac.ng",          role: "admin",      initials: "AU", memberSince: "2005-01-01", isActive: true,  attendanceRate: 99, occupation: "Administrator"          },
];

export const currentUser = mockUsers[0]; // Default to youth user for demo

export function getMockUserByRole(role: PortalRole): User {
  return mockUsers.find(u => u.role === role) ?? mockUsers[0];
}

// ─── MONTHLY CONTRIBUTIONS (chart data) ─────────────────────
export const monthlyContributions: MonthlyContribution[] = [
  { month: "Jan", amount: 25000 },
  { month: "Feb", amount: 18000 },
  { month: "Mar", amount: 32000 },
  { month: "Apr", amount: 22000 },
  { month: "May", amount: 38000 },
  { month: "Jun", amount: 28000 },
  { month: "Jul", amount: 45000 },
  { month: "Aug", amount: 31000 },
  { month: "Sep", amount: 27000 },
  { month: "Oct", amount: 41000 },
  { month: "Nov", amount: 35000 },
  { month: "Dec", amount: 52000 },
];

export const groupContributions = {
  youth:      { total: 1_240_000, thisMonth: 98_500,  members: 87  },
  mothers:    { total: 2_150_000, thisMonth: 175_000, members: 112 },
  fathers:    { total: 3_200_000, thisMonth: 260_000, members: 98  },
  workers:    { total: 980_000,  thisMonth: 82_000,  members: 64  },
  children:   { total: 145_000,  thisMonth: 12_000,  members: 156 },
  executives: { total: 5_400_000, thisMonth: 450_000, members: 12  },
  admin:      { total: 13_115_000, thisMonth: 1_077_500, members: 529 },
};

// ─── WEEKLY ATTENDANCE ────────────────────────────────────────
export const weeklyAttendance: WeeklyAttendance[] = [
  { week: "W1",  percentage: 85, count: 312 },
  { week: "W2",  percentage: 91, count: 334 },
  { week: "W3",  percentage: 78, count: 286 },
  { week: "W4",  percentage: 88, count: 323 },
  { week: "W5",  percentage: 93, count: 341 },
  { week: "W6",  percentage: 82, count: 301 },
  { week: "W7",  percentage: 89, count: 327 },
  { week: "W8",  percentage: 76, count: 279 },
  { week: "W9",  percentage: 94, count: 345 },
  { week: "W10", percentage: 87, count: 319 },
  { week: "W11", percentage: 90, count: 330 },
  { week: "W12", percentage: 96, count: 352 },
];

// ─── CONTRIBUTIONS ────────────────────────────────────────────
export const mockContributions: Contribution[] = [
  { id: "c1",  userId: "u1", userName: "Adebayo Olamide",  type: "tithe",         typeLabel: "Tithe",           amount: 25000,  date: "2026-05-05", reference: "CAC-LMH2K-X1A2", verified: true,  group: "youth"   },
  { id: "c2",  userId: "u1", userName: "Adebayo Olamide",  type: "offering",      typeLabel: "Sunday Offering", amount: 5000,   date: "2026-05-12", reference: "CAC-LMH3K-Y3B4", verified: true,  group: "youth"   },
  { id: "c3",  userId: "u1", userName: "Adebayo Olamide",  type: "building_fund", typeLabel: "Building Fund",   amount: 10000,  date: "2026-05-19", reference: "CAC-LMH4K-Z5C6", verified: true,  group: "youth"   },
  { id: "c4",  userId: "u1", userName: "Adebayo Olamide",  type: "tithe",         typeLabel: "Tithe",           amount: 25000,  date: "2026-04-07", reference: "CAC-LMH5K-A7D8", verified: true,  group: "youth"   },
  { id: "c5",  userId: "u1", userName: "Adebayo Olamide",  type: "offering",      typeLabel: "Sunday Offering", amount: 5000,   date: "2026-04-14", reference: "CAC-LMH6K-B9E0", verified: true,  group: "youth"   },
  { id: "c6",  userId: "u1", userName: "Adebayo Olamide",  type: "thanksgiving",  typeLabel: "Thanksgiving",    amount: 50000,  date: "2026-03-01", reference: "CAC-LMH7K-C1F2", verified: true,  group: "youth"   },
  { id: "c7",  userId: "u2", userName: "Ngozi Chidinma",   type: "tithe",         typeLabel: "Tithe",           amount: 35000,  date: "2026-05-04", reference: "CAC-LMH8K-D3G4", verified: true,  group: "mothers" },
  { id: "c8",  userId: "u3", userName: "Emeka Okonkwo",    type: "tithe",         typeLabel: "Tithe",           amount: 80000,  date: "2026-05-03", reference: "CAC-LMH9K-E5H6", verified: true,  group: "fathers" },
  { id: "c9",  userId: "u4", userName: "Bisi Adeleke",     type: "dues",          typeLabel: "Group Dues",      amount: 5000,   date: "2026-05-06", reference: "CAC-LMHAK-F7I8", verified: true,  group: "workers" },
  { id: "c10", userId: "u5", userName: "Tunde Fashola",    type: "special",       typeLabel: "Special",         amount: 200000, date: "2026-05-01", reference: "CAC-LMHBK-G9J0", verified: true,  group: "executives" },
];

// ─── ATTENDANCE ───────────────────────────────────────────────
export const mockAttendance: AttendanceRecord[] = [
  { id: "a1",  userId: "u1", date: "2026-05-26", serviceType: "Sunday Morning", method: "QR",     present: true,  group: "youth",   checkedInAt: "2026-05-26T07:15:00" },
  { id: "a2",  userId: "u1", date: "2026-05-21", serviceType: "Bible Study",   method: "Manual",  present: true,  group: "youth",   checkedInAt: "2026-05-21T18:05:00" },
  { id: "a3",  userId: "u1", date: "2026-05-19", serviceType: "Sunday Morning", method: "QR",     present: true,  group: "youth",   checkedInAt: "2026-05-19T07:08:00" },
  { id: "a4",  userId: "u1", date: "2026-05-16", serviceType: "Prayer Night",  method: "Online",  present: true,  group: "youth",   checkedInAt: "2026-05-16T17:58:00" },
  { id: "a5",  userId: "u1", date: "2026-05-12", serviceType: "Sunday Morning", method: "QR",     present: false, group: "youth"  },
  { id: "a6",  userId: "u1", date: "2026-05-05", serviceType: "Sunday Morning", method: "QR",     present: true,  group: "youth",   checkedInAt: "2026-05-05T07:22:00" },
  { id: "a7",  userId: "u1", date: "2026-04-28", serviceType: "Sunday Morning", method: "QR",     present: true,  group: "youth",   checkedInAt: "2026-04-28T07:11:00" },
  { id: "a8",  userId: "u1", date: "2026-04-23", serviceType: "Bible Study",   method: "Manual",  present: true,  group: "youth",   checkedInAt: "2026-04-23T18:02:00" },
];

// ─── ANNOUNCEMENTS ────────────────────────────────────────────
export const mockAnnouncements: Announcement[] = [
  {
    id: "an1",
    title: "Annual Convention 2026 — Registration Open",
    body: "The CAC Annual Convention is scheduled for July 14–18, 2026 at the National Headquarters in Ile-Ife. All members are encouraged to register early. Transportation will be coordinated by the church. Contact the church office for more details.",
    priority: "urgent",
    category: "Event",
    publishedAt: "2026-05-28T09:00:00",
    expiresAt: "2026-07-14T00:00:00",
    targetGroups: "all",
    authorName: "Pastor Tunde Fashola",
    authorRole: "General Secretary",
    isRead: false,
  },
  {
    id: "an2",
    title: "May Edition of The Church Bulletin Available",
    body: "The May 2026 edition of the CAC Monthly Bulletin is now available for download in the Documents section. It contains updates on church activities, testimonies, and upcoming events.",
    priority: "normal",
    category: "Notice",
    publishedAt: "2026-05-01T08:00:00",
    targetGroups: "all",
    authorName: "Publications Team",
    authorRole: "Media & Communications",
    isRead: false,
  },
  {
    id: "an3",
    title: "Youth Quarterly Review Meeting — June 7th",
    body: "The Youth Department quarterly review and planning meeting will hold on Saturday, June 7, 2026 at 10:00 AM in the Church Hall. All youth executives and workers must attend. Presentation of departmental reports will be required.",
    priority: "high",
    category: "Event",
    publishedAt: "2026-05-25T10:00:00",
    targetGroups: ["youth"],
    authorName: "Youth President",
    authorRole: "Youth Department",
    isRead: true,
  },
  {
    id: "an4",
    title: "Building Fund Drive — Target: ₦50 Million",
    body: "The church building expansion project is on track. We have raised ₦23.4M of our ₦50M target. Members are encouraged to give generously to the Building Fund. Special recognition will be given to major contributors.",
    priority: "high",
    category: "Finance",
    publishedAt: "2026-05-20T11:00:00",
    targetGroups: "all",
    authorName: "Finance Committee",
    authorRole: "Finance",
    isRead: false,
  },
  {
    id: "an5",
    title: "Prayer Chain for Bro. Adewale's Recovery",
    body: "Please keep Bro. Adewale Ogundimu and his family in prayer as he undergoes surgery at Lagos University Teaching Hospital. Cards and visits are welcome. Contact Sis. Ngozi for coordination.",
    priority: "normal",
    category: "Prayer",
    publishedAt: "2026-05-27T16:00:00",
    targetGroups: "all",
    authorName: "Welfare Committee",
    authorRole: "Welfare",
    isRead: false,
  },
];

// ─── EVENTS ───────────────────────────────────────────────────
export const mockEvents: ChurchEvent[] = [
  {
    id: "ev1",
    title: "Annual Convention 2026",
    description: "The most anticipated church event of the year. Five days of intense worship, prayer, and the Word.",
    date: "2026-07-14T07:00:00",
    endDate: "2026-07-18T21:00:00",
    time: "7:00 AM",
    venue: "CAC National Headquarters, Ile-Ife",
    category: "Conference",
    targetGroups: "all",
    rsvpCount: 423,
    maxAttendees: 2000,
    isRsvped: true,
  },
  {
    id: "ev2",
    title: "Youth Night of Fire",
    description: "An electrifying night of praise, worship, and the prophetic. Come hungry, leave full!",
    date: "2026-06-07T18:00:00",
    time: "6:00 PM",
    venue: "CAC Main Auditorium",
    category: "Programme",
    targetGroups: ["youth"],
    rsvpCount: 187,
    isRsvped: false,
  },
  {
    id: "ev3",
    title: "Mothers' Day Thanksgiving",
    description: "A special thanksgiving service to celebrate all the mothers in our congregation.",
    date: "2026-06-14T10:00:00",
    time: "10:00 AM",
    venue: "CAC Main Auditorium",
    category: "Service",
    targetGroups: ["mothers", "youth", "children"],
    rsvpCount: 312,
    isRsvped: false,
  },
  {
    id: "ev4",
    title: "Community Outreach — Oke-Aro",
    description: "Monthly community evangelism and welfare outreach. Bring food items and clothes for donation.",
    date: "2026-06-21T08:00:00",
    time: "8:00 AM",
    venue: "Oke-Aro Community, Ogun State",
    category: "Outreach",
    targetGroups: "all",
    rsvpCount: 56,
    isRsvped: false,
  },
  {
    id: "ev5",
    title: "Leadership Training Workshop",
    description: "A one-day intensive training for church workers and executives on effective leadership and ministry.",
    date: "2026-06-28T09:00:00",
    time: "9:00 AM",
    venue: "CAC Conference Room",
    category: "Training",
    targetGroups: ["workers", "executives"],
    rsvpCount: 34,
    isRsvped: false,
  },
];

// ─── SERMONS ──────────────────────────────────────────────────
export const mockSermons: Sermon[] = [
  {
    id: "s1",
    title: "Walking in Divine Purpose",
    preacher: "Pastor Tunde Fashola",
    date: "2026-05-26",
    duration: "52:18",
    topic: "Purpose",
    series: "Kingdom Foundations",
    description: "An anointed message on discovering and walking in God's purpose for your life, drawing from the life of Abraham.",
    scriptureRef: "Genesis 12:1-4, Jeremiah 29:11",
    listenCount: 234,
    tags: ["Purpose", "Faith", "Abraham"],
  },
  {
    id: "s2",
    title: "The Power of Consistent Prayer",
    preacher: "Evang. Grace Adeyemi",
    date: "2026-05-21",
    duration: "38:45",
    topic: "Prayer",
    series: "Prayer School",
    description: "How consistency in prayer transforms our relationship with God and unlocks supernatural breakthroughs.",
    scriptureRef: "Luke 18:1-8, Daniel 6:10",
    listenCount: 178,
    tags: ["Prayer", "Persistence", "Breakthrough"],
  },
  {
    id: "s3",
    title: "Financial Stewardship for Believers",
    preacher: "Deacon Solomon Adekunle",
    date: "2026-05-14",
    duration: "45:30",
    topic: "Finance",
    description: "Biblical principles of money management, tithing, and faithful stewardship that leads to abundance.",
    scriptureRef: "Malachi 3:10, Proverbs 3:9-10",
    listenCount: 312,
    tags: ["Stewardship", "Tithe", "Finance"],
  },
  {
    id: "s4",
    title: "Raising Godly Children in Modern Times",
    preacher: "Pastor Mrs. Comfort Obi",
    date: "2026-05-07",
    duration: "41:22",
    topic: "Family",
    series: "Family Values",
    description: "Practical, Spirit-led guidance for parents on raising children who know and love God in today's world.",
    scriptureRef: "Proverbs 22:6, Deuteronomy 6:6-7",
    listenCount: 156,
    tags: ["Parenting", "Children", "Family"],
  },
  {
    id: "s5",
    title: "The Spirit-Filled Life",
    preacher: "Pastor Tunde Fashola",
    date: "2026-04-30",
    duration: "58:14",
    topic: "Holy Spirit",
    series: "Kingdom Foundations",
    description: "Understanding and living the Spirit-filled life — the birthright of every born-again believer.",
    scriptureRef: "Acts 2:1-4, Ephesians 5:18",
    listenCount: 289,
    tags: ["Holy Spirit", "Revival", "Power"],
  },
  {
    id: "s6",
    title: "Overcoming Fear and Anxiety",
    preacher: "Evang. Grace Adeyemi",
    date: "2026-04-23",
    duration: "36:09",
    topic: "Mental Health",
    description: "A pastoral message addressing anxiety, fear, and worry through the lens of Scripture and practical faith.",
    scriptureRef: "Philippians 4:6-7, Isaiah 41:10",
    listenCount: 401,
    tags: ["Peace", "Anxiety", "Trust"],
  },
];

// ─── WELFARE ─────────────────────────────────────────────────
export const mockWelfareRequests: WelfareRequest[] = [
  { id: "w1", userId: "u6", userName: "Amara Eze",       category: "Educational Support", amount: 50000,  description: "School fees for WAEC registration",             status: "approved",  submittedAt: "2026-05-10T10:00:00", processedAt: "2026-05-15T14:00:00", group: "youth"   },
  { id: "w2", userId: "u7", userName: "Funmilayo Bakare", category: "Medical Assistance",  amount: 120000, description: "Hospital bill for appendix surgery",             status: "disbursed", submittedAt: "2026-04-20T09:00:00", processedAt: "2026-04-25T11:00:00", group: "mothers" },
  { id: "w3", userId: "u3", userName: "Emeka Okonkwo",   category: "Business Startup",    amount: 200000, description: "Starting a small provisions store after layoff",  status: "pending",   submittedAt: "2026-05-27T08:00:00", group: "fathers"  },
  { id: "w4", userId: "u1", userName: "Adebayo Olamide", category: "Emergency Relief",    amount: 30000,  description: "House fire destroyed personal belongings",       status: "approved",  submittedAt: "2026-05-22T15:00:00", processedAt: "2026-05-24T09:00:00", group: "youth"   },
];

export const mockWelfareFund: WelfareFund = {
  balance:          1_850_000,
  totalContributed: 4_200_000,
  totalDisbursed:   2_350_000,
  pendingRequests:  3,
};

// ─── DOCUMENTS ────────────────────────────────────────────────
export const mockDocuments: Document[] = [
  { id: "d1", title: "CAC Church Constitution 2024",           description: "The official constitution governing all CAC assemblies worldwide.",              category: "Constitution", fileType: "pdf",  fileSize: "3.2 MB",  uploadedAt: "2024-01-15", uploadedBy: "Admin", targetGroups: "all"          },
  { id: "d2", title: "May 2026 Church Bulletin",               description: "Monthly bulletin containing news, events, and member updates for May 2026.",     category: "Bulletin",     fileType: "pdf",  fileSize: "1.8 MB",  uploadedAt: "2026-05-01", uploadedBy: "Media Team", targetGroups: "all"     },
  { id: "d3", title: "Welfare Fund Application Form",          description: "Standard form for applying for welfare assistance from the church welfare fund.", category: "Form",         fileType: "pdf",  fileSize: "245 KB",  uploadedAt: "2026-01-10", uploadedBy: "Welfare Committee", targetGroups: "all"  },
  { id: "d4", title: "Youth Annual Report 2025",               description: "Comprehensive report on youth department activities and achievements in 2025.",    category: "Report",       fileType: "pdf",  fileSize: "5.4 MB",  uploadedAt: "2026-02-20", uploadedBy: "Youth President", targetGroups: ["youth"] },
  { id: "d5", title: "Mothers' Department Programme Booklet",  description: "Booklet for the 2026 Mothers' Day programme and thanksgiving service.",           category: "Bulletin",     fileType: "pdf",  fileSize: "890 KB",  uploadedAt: "2026-05-30", uploadedBy: "Media Team", targetGroups: ["mothers"] },
  { id: "d6", title: "Financial Report Q1 2026",               description: "First quarter 2026 church financial statement and contribution summary.",          category: "Report",       fileType: "xlsx", fileSize: "128 KB",  uploadedAt: "2026-04-15", uploadedBy: "Finance Committee", targetGroups: ["executives", "admin"] },
];

// ─── NOTIFICATIONS ────────────────────────────────────────────
export const mockNotifications: Notification[] = [
  { id: "n1", title: "Annual Convention Registration",    body: "Registration for Annual Convention 2026 is now open.",     type: "announcement", isRead: false, createdAt: "2026-05-28T09:00:00" },
  { id: "n2", title: "Contribution Confirmed",           body: "Your tithe of ₦25,000 for May has been recorded.",         type: "contribution", isRead: false, createdAt: "2026-05-05T10:30:00" },
  { id: "n3", title: "Welfare Request Approved",         body: "Your welfare request of ₦30,000 has been approved.",       type: "welfare",      isRead: false, createdAt: "2026-05-24T09:00:00" },
  { id: "n4", title: "Youth Meeting — June 7th",         body: "Reminder: Youth quarterly review meeting is next Saturday.", type: "event",       isRead: true,  createdAt: "2026-05-25T10:00:00" },
  { id: "n5", title: "Attendance Marked",                body: "Your Sunday service attendance has been recorded.",         type: "attendance",   isRead: true,  createdAt: "2026-05-26T07:15:00" },
];

// ─── DASHBOARD STATS ──────────────────────────────────────────
export function getDashboardStats(role: PortalRole): DashboardStats {
  const group = groupContributions[role];
  return {
    totalContributed:      group.total,
    thisMonthContribution: group.thisMonth,
    attendanceRate:        role === "executives" ? 96 : role === "workers" ? 95 : role === "mothers" ? 92 : 85,
    eventsAttended:        role === "executives" ? 18 : role === "workers" ? 14 : 9,
    welfareBalance:        mockWelfareFund.balance,
    memberCount:           group.members,
  };
}

// ─── TESTIMONIALS ─────────────────────────────────────────────
export const testimonials = [
  { id: "t1", name: "Sister Ngozi Chidinma",  role: "mothers",    text: "The CAC platform has made it so easy to track my contributions and stay connected with the church family. I can see my tithe records and print receipts anytime. God bless the tech team!" },
  { id: "t2", name: "Brother Adebayo Olamide", role: "youth",    text: "As a young professional, I love how modern and clean this platform feels. The QR attendance feature is brilliant — just scan and go. I never miss marking my attendance now." },
  { id: "t3", name: "Pastor Emeka Okonkwo",   role: "fathers",   text: "The transparency in finances has built so much trust among our members. Everyone can see exactly where their contributions go. This is the future of church management." },
  { id: "t4", name: "Sister Bisi Adeleke",    role: "workers",   text: "Coordinating welfare requests used to be very manual. Now everything is organized digitally and members receive timely updates. The Lord has blessed this ministry with this tool." },
];

// ─── CHURCH STATS (for homepage) ─────────────────────────────
export const churchStats = [
  { label: "Active Members",     value: 529,  suffix: "+"  },
  { label: "Years of Ministry",  value: 47,   suffix: "yrs" },
  { label: "Departments",        value: 7,    suffix:  ""  },
  { label: "Lives Transformed",  value: 1200, suffix: "+"  },
];
