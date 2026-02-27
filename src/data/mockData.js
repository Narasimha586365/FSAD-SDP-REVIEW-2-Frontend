export const activityCategories = [
  { id: 'sports', name: 'Sports', icon: '⚽', color: '#10b981' },
  { id: 'cultural', name: 'Cultural', icon: '🎭', color: '#f59e0b' },
  { id: 'technical', name: 'Technical', icon: '💻', color: '#3b82f6' },
  { id: 'academic', name: 'Academic', icon: '📚', color: '#8b5cf6' },
  { id: 'social', name: 'Social Service', icon: '🤝', color: '#ec4899' },
  { id: 'leadership', name: 'Leadership', icon: '👑', color: '#ef4444' },
  { id: 'entrepreneurship', name: 'Entrepreneurship', icon: '💡', color: '#14b8a6' },
  { id: 'other', name: 'Other', icon: '🌟', color: '#6366f1' }
];

export const students = [
  {
    id: 1,
    name: "Krishna",
    email: "krishna@student.com",
    password: "@123",
    rollNumber: "21BCE001",
    cohort: "2021-2025",
    department: "CSE",
    phone: "9876543210"
  },
  {
    id: 2,
    name: "Crish",
    email: "crish@student.com",
    password: "@456",
    rollNumber: "21BCE002",
    cohort: "2021-2025",
    department: "ECE",
    phone: "9876543211"
  }
];

export const achievements = [
  {
    id: 1,
    studentId: 1,
    title: "Winner - Smart India Hackathon 2024",
    category: "award",
    activityCategory: "technical",
    description: "First prize in software edition for developing accessibility platform",
    date: "2024-09-15",
    certificate: null
  },
  {
    id: 2,
    studentId: 1,
    title: "Best Student Award",
    category: "recognition",
    activityCategory: "academic",
    description: "Recognized for academic and extracurricular excellence",
    date: "2024-08-20",
    certificate: null
  },
  {
    id: 3,
    studentId: 2,
    title: "Inter-College Football Champion",
    category: "award",
    activityCategory: "sports",
    description: "Won first place in inter-college football tournament",
    date: "2024-10-05",
    certificate: null
  },
  {
    id: 4,
    studentId: 2,
    title: "Best Project Award - Tech Fest",
    category: "award",
    activityCategory: "technical",
    description: "Won best project for IoT-based smart home automation",
    date: "2024-07-10",
    certificate: null
  }
];

export const participations = [
  {
    id: 1,
    studentId: 1,
    activityName: "Coding Club",
    activityCategory: "club",
    role: "Member",
    duration: "1 year",
    skills: ["Programming", "Problem Solving", "Teamwork"],
    startDate: "2023-08-01",
    endDate: "2024-08-01"
  },
  {
    id: 2,
    studentId: 1,
    activityName: "Hackathon Participation",
    activityCategory: "club",
    role: "Participant",
    duration: "2 days",
    skills: ["Innovation", "Coding", "Collaboration"],
    startDate: "2026-03-15",
    endDate: "2026-03-17"
  },
  {
    id: 3,
    studentId: 2,
    activityName: "Coding Club",
    activityCategory: "club",
    role: "Member",
    duration: "1 year",
    skills: ["Programming", "Problem Solving", "Teamwork"],
    startDate: "2023-08-01",
    endDate: "2024-08-01"
  },
  {
    id: 4,
    studentId: 2,
    activityName: "Hackathon Participation",
    activityCategory: "club",
    role: "Participant",
    duration: "2 days",
    skills: ["Innovation", "Coding", "Collaboration"],
    startDate: "2026-03-15",
    endDate: "2026-03-17"
  }
];
