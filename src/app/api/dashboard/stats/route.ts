import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

const DEMO_USER_ID = 'demo-user-id'

export async function GET() {
  try {
    // Get counts
    const [
      leads,
      newLeads,
      chatbots,
      activeChatbots,
      websites,
      liveWebsites,
      funnels,
      activeFunnels,
      courses,
      publishedCourses,
      calls,
      completedCalls,
      audits,
      payments
    ] = await Promise.all([
      db.lead.count({ where: { userId: DEMO_USER_ID } }),
      db.lead.count({ where: { userId: DEMO_USER_ID, status: 'new' } }),
      db.chatbot.count({ where: { userId: DEMO_USER_ID } }),
      db.chatbot.count({ where: { userId: DEMO_USER_ID, status: 'active' } }),
      db.website.count({ where: { userId: DEMO_USER_ID } }),
      db.website.count({ where: { userId: DEMO_USER_ID, status: 'live' } }),
      db.funnel.count({ where: { userId: DEMO_USER_ID } }),
      db.funnel.count({ where: { userId: DEMO_USER_ID, status: 'active' } }),
      db.course.count({ where: { userId: DEMO_USER_ID } }),
      db.course.count({ where: { userId: DEMO_USER_ID, status: 'published' } }),
      db.aiCall.count({ where: { userId: DEMO_USER_ID } }),
      db.aiCall.count({ where: { userId: DEMO_USER_ID, status: 'completed' } }),
      db.audit.count({ where: { userId: DEMO_USER_ID } }),
      db.payment.findMany({ 
        where: { userId: DEMO_USER_ID, status: 'completed' },
        select: { amount: true }
      })
    ])
    
    const revenue = payments.reduce((sum, p) => sum + p.amount, 0)
    
    return NextResponse.json({
      totalLeads: leads,
      newLeads,
      totalChatbots: chatbots,
      activeChatbots,
      totalWebsites: websites,
      liveWebsites,
      totalFunnels: funnels,
      activeFunnels,
      totalCourses: courses,
      publishedCourses,
      totalCalls: calls,
      completedCalls,
      totalAudits: audits,
      revenue
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}
