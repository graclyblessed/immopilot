import { create } from 'zustand'
import type { 
  AppState, 
  User, 
  Lead, 
  Chatbot, 
  Website, 
  Funnel, 
  Course, 
  AiCall, 
  Audit, 
  UserSettings, 
  Activity, 
  DashboardStats,
  Notification 
} from '@/types'

// Demo user for development
const demoUser: User = {
  id: 'demo-user-id',
  email: 'demo@immopilot.com',
  name: 'Demo User',
  role: 'admin',
  createdAt: new Date(),
  updatedAt: new Date()
}

export const useAppStore = create<AppState>((set) => ({
  // Demo user
  currentUser: demoUser,
  
  // Navigation
  activeSection: 'dashboard',
  setActiveSection: (section) => set({ activeSection: section }),
  
  // Data
  leads: [],
  setLeads: (leads) => set({ leads }),
  
  chatbots: [],
  setChatbots: (chatbots) => set({ chatbots }),
  
  websites: [],
  setWebsites: (websites) => set({ websites }),
  
  funnels: [],
  setFunnels: (funnels) => set({ funnels }),
  
  courses: [],
  setCourses: (courses) => set({ courses }),
  
  calls: [],
  setCalls: (calls) => set({ calls }),
  
  audits: [],
  setAudits: (audits) => set({ audits }),
  
  settings: null,
  setSettings: (settings) => set({ settings }),
  
  activities: [],
  setActivities: (activities) => set({ activities }),
  
  stats: null,
  setStats: (stats) => set({ stats }),
  
  notifications: [],
  setNotifications: (notifications) => set({ notifications }),
  
  // Loading states
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading })
}))
