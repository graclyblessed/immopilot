'use client'

import { useState, useEffect } from 'react'
import { useAppStore } from '@/store/app-store'
import type { Lead, Chatbot, Website, Funnel, Course, AiCall, Audit, UserSettings, Activity, DashboardStats } from '@/types'

// UI Components
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

// Icons
import { 
  LayoutDashboard, 
  Users, 
  Bot, 
  Globe, 
  GitBranch, 
  GraduationCap, 
  FileSearch, 
  Phone, 
  Settings,
  Plus,
  Search,
  Bell,
  ChevronDown,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity as ActivityIcon,
  Calendar,
  Mail,
  MapPin,
  Home,
  Menu,
  Sparkles,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Play,
  Pause
} from 'lucide-react'

// Sections
const sections = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: Users },
  { id: 'chatbots', label: 'Chatbots', icon: Bot },
  { id: 'websites', label: 'Websites', icon: Globe },
  { id: 'funnels', label: 'Funnels', icon: GitBranch },
  { id: 'courses', label: 'Courses', icon: GraduationCap },
  { id: 'audits', label: 'Audits', icon: FileSearch },
  { id: 'calls', label: 'AI Calls', icon: Phone },
  { id: 'settings', label: 'Settings', icon: Settings },
]

// Status colors
const leadStatusColors: Record<string, string> = {
  new: 'bg-blue-500',
  contacted: 'bg-yellow-500',
  qualified: 'bg-green-500',
  negotiation: 'bg-purple-500',
  won: 'bg-emerald-500',
  lost: 'bg-red-500',
}

const statusColors: Record<string, string> = {
  draft: 'bg-gray-500',
  active: 'bg-green-500',
  live: 'bg-emerald-500',
  published: 'bg-blue-500',
  pending: 'bg-yellow-500',
  'in-progress': 'bg-orange-500',
  completed: 'bg-green-500',
}

// Helper to format date
const formatDate = (date: Date | string) => {
  return new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Activity icon helper
const getActivityIcon = (type: string) => {
  switch (type) {
    case 'lead': return Users
    case 'call': return Phone
    case 'chatbot': return Bot
    case 'course': return GraduationCap
    case 'audit': return FileSearch
    case 'website': return Globe
    case 'funnel': return GitBranch
    default: return ActivityIcon
  }
}

export default function ImmopilotApp() {
  const { activeSection, setActiveSection, currentUser } = useAppStore()
  
  // Data states
  const [leads, setLeads] = useState<Lead[]>([])
  const [chatbots, setChatbots] = useState<Chatbot[]>([])
  const [websites, setWebsites] = useState<Website[]>([])
  const [funnels, setFunnels] = useState<Funnel[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [calls, setCalls] = useState<AiCall[]>([])
  const [audits, setAudits] = useState<Audit[]>([])
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [activities, setActivities] = useState<Activity[]>([])
  const [stats, setStats] = useState<DashboardStats | null>(null)
  
  // Loading states
  const [isLoading, setIsLoading] = useState(true)
  
  // Dialog states
  const [leadDialogOpen, setLeadDialogOpen] = useState(false)
  const [chatbotDialogOpen, setChatbotDialogOpen] = useState(false)
  const [websiteDialogOpen, setWebsiteDialogOpen] = useState(false)
  const [funnelDialogOpen, setFunnelDialogOpen] = useState(false)
  const [courseDialogOpen, setCourseDialogOpen] = useState(false)
  const [auditDialogOpen, setAuditDialogOpen] = useState(false)
  const [callDialogOpen, setCallDialogOpen] = useState(false)
  
  // Edit states
  const [editingLead, setEditingLead] = useState<Lead | null>(null)
  const [editingChatbot, setEditingChatbot] = useState<Chatbot | null>(null)
  const [editingWebsite, setEditingWebsite] = useState<Website | null>(null)
  const [editingFunnel, setEditingFunnel] = useState<Funnel | null>(null)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [editingAudit, setEditingAudit] = useState<Audit | null>(null)
  const [editingCall, setEditingCall] = useState<AiCall | null>(null)
  
  // Search states
  const [leadSearch, setLeadSearch] = useState('')
  
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // Form states
  const [leadForm, setLeadForm] = useState({
    name: '',
    email: '',
    phone: '',
    source: '',
    status: 'new',
    propertyType: '',
    budget: '',
    location: '',
    notes: '',
    score: 0
  })
  
  const [chatbotForm, setChatbotForm] = useState({
    name: '',
    description: '',
    status: 'draft'
  })
  
  const [websiteForm, setWebsiteForm] = useState({
    name: '',
    domain: '',
    status: 'draft',
    template: 'modern'
  })
  
  const [funnelForm, setFunnelForm] = useState({
    name: '',
    description: '',
    status: 'draft'
  })
  
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    status: 'draft',
    price: 0
  })
  
  const [auditForm, setAuditForm] = useState({
    propertyUrl: '',
    status: 'pending'
  })
  
  const [callForm, setCallForm] = useState({
    phoneNumber: '',
    status: 'pending'
  })

  // Fetch all data
  const fetchData = async () => {
    setIsLoading(true)
    try {
      const [leadsRes, chatbotsRes, websitesRes, funnelsRes, coursesRes, callsRes, auditsRes, settingsRes, activitiesRes, statsRes] = await Promise.all([
        fetch('/api/leads'),
        fetch('/api/chatbots'),
        fetch('/api/websites'),
        fetch('/api/funnels'),
        fetch('/api/courses'),
        fetch('/api/calls'),
        fetch('/api/audits'),
        fetch('/api/settings'),
        fetch('/api/activities'),
        fetch('/api/dashboard/stats')
      ])
      
      setLeads(await leadsRes.json())
      setChatbots(await chatbotsRes.json())
      setWebsites(await websitesRes.json())
      setFunnels(await funnelsRes.json())
      setCourses(await coursesRes.json())
      setCalls(await callsRes.json())
      setAudits(await auditsRes.json())
      setSettings(await settingsRes.json())
      setActivities(await activitiesRes.json())
      setStats(await statsRes.json())
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  useEffect(() => {
    fetchData()
  }, [])

  // CRUD Operations for Leads
  const handleSaveLead = async () => {
    try {
      if (editingLead) {
        const res = await fetch('/api/leads', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingLead.id, ...leadForm })
        })
        const updated = await res.json()
        setLeads(leads.map(l => l.id === updated.id ? updated : l))
      } else {
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadForm)
        })
        const created = await res.json()
        setLeads([created, ...leads])
      }
      resetLeadForm()
    } catch (error) {
      console.error('Error saving lead:', error)
    }
  }
  
  const resetLeadForm = () => {
    setLeadForm({ name: '', email: '', phone: '', source: '', status: 'new', propertyType: '', budget: '', location: '', notes: '', score: 0 })
    setEditingLead(null)
    setLeadDialogOpen(false)
  }
  
  const handleDeleteLead = async (id: string) => {
    try {
      await fetch(`/api/leads?id=${id}`, { method: 'DELETE' })
      setLeads(leads.filter(l => l.id !== id))
    } catch (error) {
      console.error('Error deleting lead:', error)
    }
  }

  // CRUD Operations for Chatbots
  const handleSaveChatbot = async () => {
    try {
      if (editingChatbot) {
        const res = await fetch('/api/chatbots', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingChatbot.id, ...chatbotForm })
        })
        const updated = await res.json()
        setChatbots(chatbots.map(c => c.id === updated.id ? updated : c))
      } else {
        const res = await fetch('/api/chatbots', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(chatbotForm)
        })
        const created = await res.json()
        setChatbots([created, ...chatbots])
      }
      resetChatbotForm()
    } catch (error) {
      console.error('Error saving chatbot:', error)
    }
  }
  
  const resetChatbotForm = () => {
    setChatbotForm({ name: '', description: '', status: 'draft' })
    setEditingChatbot(null)
    setChatbotDialogOpen(false)
  }
  
  const handleDeleteChatbot = async (id: string) => {
    try {
      await fetch(`/api/chatbots?id=${id}`, { method: 'DELETE' })
      setChatbots(chatbots.filter(c => c.id !== id))
    } catch (error) {
      console.error('Error deleting chatbot:', error)
    }
  }

  // CRUD Operations for Websites
  const handleSaveWebsite = async () => {
    try {
      if (editingWebsite) {
        const res = await fetch('/api/websites', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingWebsite.id, ...websiteForm })
        })
        const updated = await res.json()
        setWebsites(websites.map(w => w.id === updated.id ? updated : w))
      } else {
        const res = await fetch('/api/websites', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(websiteForm)
        })
        const created = await res.json()
        setWebsites([created, ...websites])
      }
      resetWebsiteForm()
    } catch (error) {
      console.error('Error saving website:', error)
    }
  }
  
  const resetWebsiteForm = () => {
    setWebsiteForm({ name: '', domain: '', status: 'draft', template: 'modern' })
    setEditingWebsite(null)
    setWebsiteDialogOpen(false)
  }
  
  const handleDeleteWebsite = async (id: string) => {
    try {
      await fetch(`/api/websites?id=${id}`, { method: 'DELETE' })
      setWebsites(websites.filter(w => w.id !== id))
    } catch (error) {
      console.error('Error deleting website:', error)
    }
  }

  // CRUD Operations for Funnels
  const handleSaveFunnel = async () => {
    try {
      if (editingFunnel) {
        const res = await fetch('/api/funnels', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingFunnel.id, ...funnelForm })
        })
        const updated = await res.json()
        setFunnels(funnels.map(f => f.id === updated.id ? updated : f))
      } else {
        const res = await fetch('/api/funnels', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(funnelForm)
        })
        const created = await res.json()
        setFunnels([created, ...funnels])
      }
      resetFunnelForm()
    } catch (error) {
      console.error('Error saving funnel:', error)
    }
  }
  
  const resetFunnelForm = () => {
    setFunnelForm({ name: '', description: '', status: 'draft' })
    setEditingFunnel(null)
    setFunnelDialogOpen(false)
  }
  
  const handleDeleteFunnel = async (id: string) => {
    try {
      await fetch(`/api/funnels?id=${id}`, { method: 'DELETE' })
      setFunnels(funnels.filter(f => f.id !== id))
    } catch (error) {
      console.error('Error deleting funnel:', error)
    }
  }

  // CRUD Operations for Courses
  const handleSaveCourse = async () => {
    try {
      if (editingCourse) {
        const res = await fetch('/api/courses', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingCourse.id, ...courseForm })
        })
        const updated = await res.json()
        setCourses(courses.map(c => c.id === updated.id ? updated : c))
      } else {
        const res = await fetch('/api/courses', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(courseForm)
        })
        const created = await res.json()
        setCourses([created, ...courses])
      }
      resetCourseForm()
    } catch (error) {
      console.error('Error saving course:', error)
    }
  }
  
  const resetCourseForm = () => {
    setCourseForm({ title: '', description: '', status: 'draft', price: 0 })
    setEditingCourse(null)
    setCourseDialogOpen(false)
  }
  
  const handleDeleteCourse = async (id: string) => {
    try {
      await fetch(`/api/courses?id=${id}`, { method: 'DELETE' })
      setCourses(courses.filter(c => c.id !== id))
    } catch (error) {
      console.error('Error deleting course:', error)
    }
  }

  // CRUD Operations for Audits
  const handleSaveAudit = async () => {
    try {
      if (editingAudit) {
        const res = await fetch('/api/audits', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingAudit.id, ...auditForm })
        })
        const updated = await res.json()
        setAudits(audits.map(a => a.id === updated.id ? updated : a))
      } else {
        const res = await fetch('/api/audits', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(auditForm)
        })
        const created = await res.json()
        setAudits([created, ...audits])
      }
      resetAuditForm()
    } catch (error) {
      console.error('Error saving audit:', error)
    }
  }
  
  const resetAuditForm = () => {
    setAuditForm({ propertyUrl: '', status: 'pending' })
    setEditingAudit(null)
    setAuditDialogOpen(false)
  }
  
  const handleDeleteAudit = async (id: string) => {
    try {
      await fetch(`/api/audits?id=${id}`, { method: 'DELETE' })
      setAudits(audits.filter(a => a.id !== id))
    } catch (error) {
      console.error('Error deleting audit:', error)
    }
  }

  // CRUD Operations for Calls
  const handleSaveCall = async () => {
    try {
      if (editingCall) {
        const res = await fetch('/api/calls', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingCall.id, ...callForm })
        })
        const updated = await res.json()
        setCalls(calls.map(c => c.id === updated.id ? updated : c))
      } else {
        const res = await fetch('/api/calls', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(callForm)
        })
        const created = await res.json()
        setCalls([created, ...calls])
      }
      resetCallForm()
    } catch (error) {
      console.error('Error saving call:', error)
    }
  }
  
  const resetCallForm = () => {
    setCallForm({ phoneNumber: '', status: 'pending' })
    setEditingCall(null)
    setCallDialogOpen(false)
  }
  
  const handleDeleteCall = async (id: string) => {
    try {
      await fetch(`/api/calls?id=${id}`, { method: 'DELETE' })
      setCalls(calls.filter(c => c.id !== id))
    } catch (error) {
      console.error('Error deleting call:', error)
    }
  }

  // Settings save
  const handleSaveSettings = async (newSettings: Partial<UserSettings>) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      })
      const updated = await res.json()
      setSettings(updated)
    } catch (error) {
      console.error('Error saving settings:', error)
    }
  }

  // Filter leads by search
  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
    lead.email.toLowerCase().includes(leadSearch.toLowerCase()) ||
    lead.location?.toLowerCase().includes(leadSearch.toLowerCase())
  )

  // Sidebar Component
  const Sidebar = ({ className = '' }: { className?: string }) => (
    <div className={`flex flex-col h-full bg-slate-900 text-white ${className}`}>
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
            <Home className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Immopilot</h1>
            <p className="text-xs text-slate-400">Real Estate CRM</p>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {sections.map((section) => {
          const Icon = section.icon
          const isActive = activeSection === section.id
          return (
            <button
              key={section.id}
              onClick={() => {
                setActiveSection(section.id)
                setMobileMenuOpen(false)
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                isActive 
                  ? 'bg-emerald-600 text-white' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{section.label}</span>
            </button>
          )
        })}
      </nav>
      
      {/* User Info */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src="" />
            <AvatarFallback className="bg-emerald-600 text-white">
              {currentUser?.name?.charAt(0) || 'D'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{currentUser?.name || 'Demo User'}</p>
            <p className="text-xs text-slate-400 truncate">{currentUser?.email || 'demo@immopilot.com'}</p>
          </div>
        </div>
      </div>
    </div>
  )

  // Dashboard Component
  const DashboardSection = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-3xl font-bold">{stats?.totalLeads || 0}</p>
                <div className="flex items-center gap-1 mt-1 text-sm text-emerald-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+{stats?.newLeads || 0} new</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Chatbots</p>
                <p className="text-3xl font-bold">{stats?.activeChatbots || 0}</p>
                <p className="text-sm text-muted-foreground mt-1">of {stats?.totalChatbots || 0} total</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Live Websites</p>
                <p className="text-3xl font-bold">{stats?.liveWebsites || 0}</p>
                <p className="text-sm text-muted-foreground mt-1">of {stats?.totalWebsites || 0} total</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenue</p>
                <p className="text-3xl font-bold">€{(stats?.revenue || 0).toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-1 text-sm text-emerald-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+12% this month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Funnels</p>
                <p className="text-xl font-bold">{stats?.activeFunnels || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Published Courses</p>
                <p className="text-xl font-bold">{stats?.publishedCourses || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed Calls</p>
                <p className="text-xl font-bold">{stats?.completedCalls || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Leads & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Leads</span>
              <Button variant="ghost" size="sm" onClick={() => setActiveSection('leads')}>
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {leads.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center gap-4">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-slate-200">
                      {lead.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{lead.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{lead.email}</p>
                  </div>
                  <Badge className={`${leadStatusColors[lead.status]} text-white`}>
                    {lead.status}
                  </Badge>
                </div>
              ))}
              {leads.length === 0 && (
                <p className="text-center text-muted-foreground py-4">No leads yet</p>
              )}
            </div>
          </CardContent>
        </Card>
        
        {/* Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px]">
              <div className="space-y-4">
                {activities.map((activity) => {
                  const Icon = getActivityIcon(activity.type)
                  return (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-slate-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.title}</p>
                        {activity.description && (
                          <p className="text-xs text-muted-foreground">{activity.description}</p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(activity.createdAt)}
                        </p>
                      </div>
                    </div>
                  )
                })}
                {activities.length === 0 && (
                  <p className="text-center text-muted-foreground py-4">No activity yet</p>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  // Leads Section
  const LeadsSection = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search leads..."
            value={leadSearch}
            onChange={(e) => setLeadSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Dialog open={leadDialogOpen} onOpenChange={setLeadDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => resetLeadForm()}>
              <Plus className="w-4 h-4 mr-2" />
              Add Lead
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingLead ? 'Edit Lead' : 'Add New Lead'}</DialogTitle>
              <DialogDescription>
                {editingLead ? 'Update lead information' : 'Add a new lead to your CRM'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="source">Source</Label>
                  <Select value={leadForm.source} onValueChange={(v) => setLeadForm({ ...leadForm, source: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Website">Website</SelectItem>
                      <SelectItem value="Chatbot">Chatbot</SelectItem>
                      <SelectItem value="Referral">Referral</SelectItem>
                      <SelectItem value="Facebook">Facebook</SelectItem>
                      <SelectItem value="Google Ads">Google Ads</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={leadForm.status} onValueChange={(v) => setLeadForm({ ...leadForm, status: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="contacted">Contacted</SelectItem>
                      <SelectItem value="qualified">Qualified</SelectItem>
                      <SelectItem value="negotiation">Negotiation</SelectItem>
                      <SelectItem value="won">Won</SelectItem>
                      <SelectItem value="lost">Lost</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Select value={leadForm.propertyType} onValueChange={(v) => setLeadForm({ ...leadForm, propertyType: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Apartment">Apartment</SelectItem>
                      <SelectItem value="House">House</SelectItem>
                      <SelectItem value="Villa">Villa</SelectItem>
                      <SelectItem value="Loft">Loft</SelectItem>
                      <SelectItem value="Land">Land</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="budget">Budget</Label>
                  <Input
                    id="budget"
                    value={leadForm.budget}
                    onChange={(e) => setLeadForm({ ...leadForm, budget: e.target.value })}
                    placeholder="e.g., 300000-400000"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={leadForm.location}
                    onChange={(e) => setLeadForm({ ...leadForm, location: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={leadForm.notes}
                  onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={resetLeadForm}>Cancel</Button>
              <Button onClick={handleSaveLead}>{editingLead ? 'Update' : 'Create'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      <Card>
        <CardContent className="p-0">
          <ScrollArea className="max-h-[600px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {lead.name}
                      </div>
                    </TableCell>
                    <TableCell>{lead.email}</TableCell>
                    <TableCell>{lead.phone || '-'}</TableCell>
                    <TableCell>
                      <Badge className={`${leadStatusColors[lead.status]} text-white`}>
                        {lead.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{lead.source || '-'}</TableCell>
                    <TableCell>{lead.location || '-'}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={lead.score} className="w-16 h-2" />
                        <span className="text-sm">{lead.score}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => {
                            setEditingLead(lead)
                            setLeadForm({
                              name: lead.name,
                              email: lead.email,
                              phone: lead.phone || '',
                              source: lead.source || '',
                              status: lead.status,
                              propertyType: lead.propertyType || '',
                              budget: lead.budget || '',
                              location: lead.location || '',
                              notes: lead.notes || '',
                              score: lead.score
                            })
                            setLeadDialogOpen(true)
                          }}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteLead(lead.id)}>
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredLeads.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No leads found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )

  // Generic Section Component
  const GenericSection = ({ 
    title, 
    data, 
    dialogOpen, 
    setDialogOpen, 
    form, 
    setForm, 
    handleSave, 
    handleDelete, 
    resetForm,
    editingItem,
    setEditingItem,
    fields,
    renderCard
  }: {
    title: string
    data: any[]
    dialogOpen: boolean
    setDialogOpen: (open: boolean) => void
    form: any
    setForm: (form: any) => void
    handleSave: () => void
    handleDelete: (id: string) => void
    resetForm: () => void
    editingItem: any
    setEditingItem: (item: any) => void
    fields: { key: string; label: string; type?: string; options?: string[] }[]
    renderCard: (item: any) => React.ReactNode
  }) => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">{title}</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="w-4 h-4 mr-2" />
              Add {title.slice(0, -1)}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingItem ? `Edit ${title.slice(0, -1)}` : `Add New ${title.slice(0, -1)}`}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {fields.map((field) => (
                <div key={field.key}>
                  <Label>{field.label}</Label>
                  {field.type === 'textarea' ? (
                    <Textarea
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    />
                  ) : field.options ? (
                    <Select value={form[field.key]} onValueChange={(v) => setForm({ ...form, [field.key]: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options.map((opt) => (
                          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : field.type === 'number' ? (
                    <Input
                      type="number"
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: parseFloat(e.target.value) || 0 })}
                    />
                  ) : (
                    <Input
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    />
                  )}
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={resetForm}>Cancel</Button>
              <Button onClick={handleSave}>{editingItem ? 'Update' : 'Create'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((item) => (
          <Card key={item.id} className="relative group">
            {renderCard(item)}
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => {
                    setEditingItem(item)
                    const newForm: any = {}
                    fields.forEach(f => {
                      newForm[f.key] = item[f.key] || ''
                    })
                    setForm(newForm)
                    setDialogOpen(true)
                  }}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </Card>
        ))}
        {data.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="py-8 text-center text-muted-foreground">
              No {title.toLowerCase()} found. Create your first one!
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )

  // Chatbots Section
  const ChatbotsSection = () => (
    <GenericSection
      title="Chatbots"
      data={chatbots}
      dialogOpen={chatbotDialogOpen}
      setDialogOpen={setChatbotDialogOpen}
      form={chatbotForm}
      setForm={setChatbotForm}
      handleSave={handleSaveChatbot}
      handleDelete={handleDeleteChatbot}
      resetForm={resetChatbotForm}
      editingItem={editingChatbot}
      setEditingItem={setEditingChatbot}
      fields={[
        { key: 'name', label: 'Name' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'status', label: 'Status', options: ['draft', 'active', 'paused'] }
      ]}
      renderCard={(chatbot) => (
        <>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-emerald-600" />
              <CardTitle className="text-lg">{chatbot.name}</CardTitle>
            </div>
            <Badge className={`${statusColors[chatbot.status]} text-white w-fit`}>
              {chatbot.status}
            </Badge>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {chatbot.description || 'No description'}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Created {formatDate(chatbot.createdAt)}
            </p>
          </CardContent>
        </>
      )}
    />
  )

  // Websites Section
  const WebsitesSection = () => (
    <GenericSection
      title="Websites"
      data={websites}
      dialogOpen={websiteDialogOpen}
      setDialogOpen={setWebsiteDialogOpen}
      form={websiteForm}
      setForm={setWebsiteForm}
      handleSave={handleSaveWebsite}
      handleDelete={handleDeleteWebsite}
      resetForm={resetWebsiteForm}
      editingItem={editingWebsite}
      setEditingItem={setEditingWebsite}
      fields={[
        { key: 'name', label: 'Name' },
        { key: 'domain', label: 'Domain' },
        { key: 'status', label: 'Status', options: ['draft', 'live', 'paused'] },
        { key: 'template', label: 'Template', options: ['modern', 'classic', 'luxury', 'minimal'] }
      ]}
      renderCard={(website) => (
        <>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-lg">{website.name}</CardTitle>
            </div>
            <Badge className={`${statusColors[website.status]} text-white w-fit`}>
              {website.status}
            </Badge>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {website.domain || 'No domain set'}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Template: {website.template}
            </p>
          </CardContent>
        </>
      )}
    />
  )

  // Funnels Section
  const FunnelsSection = () => (
    <GenericSection
      title="Funnels"
      data={funnels}
      dialogOpen={funnelDialogOpen}
      setDialogOpen={setFunnelDialogOpen}
      form={funnelForm}
      setForm={setFunnelForm}
      handleSave={handleSaveFunnel}
      handleDelete={handleDeleteFunnel}
      resetForm={resetFunnelForm}
      editingItem={editingFunnel}
      setEditingItem={setEditingFunnel}
      fields={[
        { key: 'name', label: 'Name' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'status', label: 'Status', options: ['draft', 'active', 'paused'] }
      ]}
      renderCard={(funnel) => (
        <>
          <CardHeader>
            <div className="flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-green-600" />
              <CardTitle className="text-lg">{funnel.name}</CardTitle>
            </div>
            <Badge className={`${statusColors[funnel.status]} text-white w-fit`}>
              {funnel.status}
            </Badge>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {funnel.description || 'No description'}
            </p>
          </CardContent>
        </>
      )}
    />
  )

  // Courses Section
  const CoursesSection = () => (
    <GenericSection
      title="Courses"
      data={courses}
      dialogOpen={courseDialogOpen}
      setDialogOpen={setCourseDialogOpen}
      form={courseForm}
      setForm={setCourseForm}
      handleSave={handleSaveCourse}
      handleDelete={handleDeleteCourse}
      resetForm={resetCourseForm}
      editingItem={editingCourse}
      setEditingItem={setEditingCourse}
      fields={[
        { key: 'title', label: 'Title' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'status', label: 'Status', options: ['draft', 'published', 'archived'] },
        { key: 'price', label: 'Price (€)', type: 'number' }
      ]}
      renderCard={(course) => (
        <>
          <CardHeader>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
              <CardTitle className="text-lg">{course.title}</CardTitle>
            </div>
            <Badge className={`${statusColors[course.status]} text-white w-fit`}>
              {course.status}
            </Badge>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {course.description || 'No description'}
            </p>
            <p className="text-lg font-bold mt-2">€{course.price}</p>
          </CardContent>
        </>
      )}
    />
  )

  // Audits Section
  const AuditsSection = () => (
    <GenericSection
      title="Audits"
      data={audits}
      dialogOpen={auditDialogOpen}
      setDialogOpen={setAuditDialogOpen}
      form={auditForm}
      setForm={setAuditForm}
      handleSave={handleSaveAudit}
      handleDelete={handleDeleteAudit}
      resetForm={resetAuditForm}
      editingItem={editingAudit}
      setEditingItem={setEditingAudit}
      fields={[
        { key: 'propertyUrl', label: 'Property URL' },
        { key: 'status', label: 'Status', options: ['pending', 'in-progress', 'completed'] }
      ]}
      renderCard={(audit) => (
        <>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileSearch className="w-5 h-5 text-amber-600" />
              <CardTitle className="text-lg">Audit #{audit.id.slice(0, 8)}</CardTitle>
            </div>
            <Badge className={`${statusColors[audit.status]} text-white w-fit`}>
              {audit.status}
            </Badge>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground truncate">
              {audit.propertyUrl || 'No URL'}
            </p>
            {audit.status === 'completed' && (
              <div className="mt-2">
                <p className="text-sm font-medium">Score</p>
                <div className="flex items-center gap-2">
                  <Progress value={audit.score} className="flex-1" />
                  <span className="font-bold">{audit.score}/100</span>
                </div>
              </div>
            )}
          </CardContent>
        </>
      )}
    />
  )

  // AI Calls Section
  const CallsSection = () => (
    <GenericSection
      title="AI Calls"
      data={calls}
      dialogOpen={callDialogOpen}
      setDialogOpen={setCallDialogOpen}
      form={callForm}
      setForm={setCallForm}
      handleSave={handleSaveCall}
      handleDelete={handleDeleteCall}
      resetForm={resetCallForm}
      editingItem={editingCall}
      setEditingItem={setEditingCall}
      fields={[
        { key: 'phoneNumber', label: 'Phone Number' },
        { key: 'status', label: 'Status', options: ['pending', 'in-progress', 'completed', 'failed'] }
      ]}
      renderCard={(call) => (
        <>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-rose-600" />
              <CardTitle className="text-lg">{call.phoneNumber}</CardTitle>
            </div>
            <Badge className={`${statusColors[call.status]} text-white w-fit`}>
              {call.status}
            </Badge>
          </CardHeader>
          <CardContent>
            {call.duration && (
              <p className="text-sm text-muted-foreground">
                Duration: {Math.floor(call.duration / 60)}m {call.duration % 60}s
              </p>
            )}
            {call.summary && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                {call.summary}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              Created {formatDate(call.createdAt)}
            </p>
          </CardContent>
        </>
      )}
    />
  )

  // Settings Section
  const SettingsSection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Settings</h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Name</Label>
              <Input value={currentUser?.name || ''} disabled />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={currentUser?.email || ''} disabled />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Customize your experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Language</Label>
                <p className="text-sm text-muted-foreground">Select your preferred language</p>
              </div>
              <Select 
                value={settings?.language || 'fr'} 
                onValueChange={(v) => handleSaveSettings({ language: v })}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Timezone</Label>
                <p className="text-sm text-muted-foreground">Set your local timezone</p>
              </div>
              <Select 
                value={settings?.timezone || 'Europe/Paris'} 
                onValueChange={(v) => handleSaveSettings({ timezone: v })}
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Europe/Paris">Europe/Paris</SelectItem>
                  <SelectItem value="Europe/London">Europe/London</SelectItem>
                  <SelectItem value="America/New_York">America/New York</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Theme</Label>
                <p className="text-sm text-muted-foreground">Choose your theme</p>
              </div>
              <Select 
                value={settings?.theme || 'light'} 
                onValueChange={(v) => handleSaveSettings({ theme: v })}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Manage how you receive updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive updates via email</p>
              </div>
              <Switch 
                checked={settings?.emailNotifications ?? true}
                onCheckedChange={(v) => handleSaveSettings({ emailNotifications: v })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Push Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive push notifications</p>
              </div>
              <Switch 
                checked={settings?.pushNotifications ?? true}
                onCheckedChange={(v) => handleSaveSettings({ pushNotifications: v })}
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>AI Configuration</CardTitle>
            <CardDescription>Configure AI-powered features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>AI Model</Label>
                <p className="text-sm text-muted-foreground">Select the AI model to use</p>
              </div>
              <Select 
                value={settings?.aiModel || 'gpt-4'} 
                onValueChange={(v) => handleSaveSettings({ aiModel: v })}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt-4">GPT-4</SelectItem>
                  <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                  <SelectItem value="gpt-3.5-turbo">GPT-3.5</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>OpenAI API Key</Label>
              <Input 
                type="password" 
                placeholder="sk-..."
                value={settings?.openaiApiKey || ''}
                onChange={(e) => handleSaveSettings({ openaiApiKey: e.target.value })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Two-Factor Authentication</Label>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Switch 
                checked={settings?.twoFactorEnabled ?? false}
                onCheckedChange={(v) => handleSaveSettings({ twoFactorEnabled: v })}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  // Render active section
  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardSection />
      case 'leads':
        return <LeadsSection />
      case 'chatbots':
        return <ChatbotsSection />
      case 'websites':
        return <WebsitesSection />
      case 'funnels':
        return <FunnelsSection />
      case 'courses':
        return <CoursesSection />
      case 'audits':
        return <AuditsSection />
      case 'calls':
        return <CallsSection />
      case 'settings':
        return <SettingsSection />
      default:
        return <DashboardSection />
    }
  }

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 shrink-0">
        <Sidebar />
      </div>
      
      {/* Mobile Sidebar */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <Sidebar />
        </SheetContent>
      </Sheet>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b px-4 lg:px-6 py-4 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <h1 className="text-xl lg:text-2xl font-bold capitalize">
                {sections.find(s => s.id === activeSection)?.label || 'Dashboard'}
              </h1>
            </div>
            
            <div className="flex items-center gap-2 lg:gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="hidden sm:flex items-center gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-emerald-600 text-white">
                        {currentUser?.name?.charAt(0) || 'D'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden md:inline">{currentUser?.name || 'Demo User'}</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setActiveSection('settings')}>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
        
        {/* Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">Loading...</p>
              </div>
            </div>
          ) : (
            renderSection()
          )}
        </main>
      </div>
    </div>
  )
}
