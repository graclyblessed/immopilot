// Lead Types
export interface Lead {
  id: string
  name: string
  email: string
  phone?: string | null
  source?: string | null
  status: string
  propertyType?: string | null
  budget?: string | null
  location?: string | null
  notes?: string | null
  score: number
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface LeadInput {
  name: string
  email: string
  phone?: string
  source?: string
  status?: string
  propertyType?: string
  budget?: string
  location?: string
  notes?: string
  score?: number
}

// Chatbot Types
export interface Chatbot {
  id: string
  name: string
  description?: string | null
  status: string
  config?: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface ChatbotInput {
  name: string
  description?: string
  status?: string
  config?: string
}

// Website Types
export interface Website {
  id: string
  name: string
  domain?: string | null
  status: string
  template?: string | null
  content?: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface WebsiteInput {
  name: string
  domain?: string
  status?: string
  template?: string
  content?: string
}

// Funnel Types
export interface Funnel {
  id: string
  name: string
  description?: string | null
  status: string
  steps?: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface FunnelInput {
  name: string
  description?: string
  status?: string
  steps?: string
}

// Course Types
export interface Course {
  id: string
  title: string
  description?: string | null
  status: string
  modules?: string | null
  price: number
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface CourseInput {
  title: string
  description?: string
  status?: string
  modules?: string
  price?: number
}

// AI Call Types
export interface AiCall {
  id: string
  phoneNumber: string
  status: string
  duration?: number | null
  recording?: string | null
  transcript?: string | null
  summary?: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface AiCallInput {
  phoneNumber: string
  status?: string
  duration?: number
  recording?: string
  transcript?: string
  summary?: string
}

// Audit Types
export interface Audit {
  id: string
  propertyUrl?: string | null
  score: number
  issues?: string | null
  suggestions?: string | null
  status: string
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface AuditInput {
  propertyUrl?: string
  score?: number
  issues?: string
  suggestions?: string
  status?: string
}

// Payment Types
export interface Payment {
  id: string
  amount: number
  currency: string
  status: string
  paymentMethod?: string | null
  stripeId?: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

// Notification Types
export interface Notification {
  id: string
  title: string
  message: string
  type: string
  read: boolean
  userId: string
  createdAt: Date
}

// User Settings Types
export interface UserSettings {
  id: string
  userId: string
  language: string
  timezone: string
  emailNotifications: boolean
  pushNotifications: boolean
  twoFactorEnabled: boolean
  aiModel: string
  openaiApiKey?: string | null
  theme: string
  createdAt: Date
  updatedAt: Date
}

export interface UserSettingsInput {
  language?: string
  timezone?: string
  emailNotifications?: boolean
  pushNotifications?: boolean
  twoFactorEnabled?: boolean
  aiModel?: string
  openaiApiKey?: string
  theme?: string
}

// Activity Types
export interface Activity {
  id: string
  type: string
  title: string
  description?: string | null
  userId: string
  createdAt: Date
}

// Dashboard Stats
export interface DashboardStats {
  totalLeads: number
  newLeads: number
  totalChatbots: number
  activeChatbots: number
  totalWebsites: number
  liveWebsites: number
  totalFunnels: number
  activeFunnels: number
  totalCourses: number
  publishedCourses: number
  totalCalls: number
  completedCalls: number
  totalAudits: number
  revenue: number
}

// User Types
export interface User {
  id: string
  email: string
  name?: string | null
  image?: string | null
  role: string
  createdAt: Date
  updatedAt: Date
}

// App State
export interface AppState {
  // Demo user
  currentUser: User | null
  
  // Navigation
  activeSection: string
  setActiveSection: (section: string) => void
  
  // Data
  leads: Lead[]
  setLeads: (leads: Lead[]) => void
  
  chatbots: Chatbot[]
  setChatbots: (chatbots: Chatbot[]) => void
  
  websites: Website[]
  setWebsites: (websites: Website[]) => void
  
  funnels: Funnel[]
  setFunnels: (funnels: Funnel[]) => void
  
  courses: Course[]
  setCourses: (courses: Course[]) => void
  
  calls: AiCall[]
  setCalls: (calls: AiCall[]) => void
  
  audits: Audit[]
  setAudits: (audits: Audit[]) => void
  
  settings: UserSettings | null
  setSettings: (settings: UserSettings | null) => void
  
  activities: Activity[]
  setActivities: (activities: Activity[]) => void
  
  stats: DashboardStats | null
  setStats: (stats: DashboardStats | null) => void
  
  notifications: Notification[]
  setNotifications: (notifications: Notification[]) => void
  
  // Loading states
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}
