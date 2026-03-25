import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Demo user ID
const DEMO_USER_ID = 'demo-user-id'

// GET - Fetch all leads
export async function GET() {
  try {
    // Ensure demo user exists
    let user = await db.user.findUnique({
      where: { id: DEMO_USER_ID }
    })
    
    if (!user) {
      user = await db.user.create({
        data: {
          id: DEMO_USER_ID,
          email: 'demo@immopilot.com',
          name: 'Demo User',
          role: 'admin'
        }
      })
    }
    
    const leads = await db.lead.findMany({
      where: { userId: DEMO_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json(leads)
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 })
  }
}

// POST - Create a new lead
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Ensure demo user exists
    let user = await db.user.findUnique({
      where: { id: DEMO_USER_ID }
    })
    
    if (!user) {
      user = await db.user.create({
        data: {
          id: DEMO_USER_ID,
          email: 'demo@immopilot.com',
          name: 'Demo User',
          role: 'admin'
        }
      })
    }
    
    const lead = await db.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        source: data.source || null,
        status: data.status || 'new',
        propertyType: data.propertyType || null,
        budget: data.budget || null,
        location: data.location || null,
        notes: data.notes || null,
        score: data.score || 0,
        userId: DEMO_USER_ID
      }
    })
    
    // Create activity
    await db.activity.create({
      data: {
        type: 'lead',
        title: `New lead created: ${lead.name}`,
        description: `Lead added from ${lead.source || 'unknown source'}`,
        userId: DEMO_USER_ID
      }
    })
    
    return NextResponse.json(lead)
  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json({ error: 'Failed to create lead' }, { status: 500 })
  }
}

// PUT - Update a lead
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    
    const lead = await db.lead.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(lead)
  } catch (error) {
    console.error('Error updating lead:', error)
    return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 })
  }
}

// DELETE - Delete a lead
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Lead ID required' }, { status: 400 })
    }
    
    await db.lead.delete({
      where: { id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting lead:', error)
    return NextResponse.json({ error: 'Failed to delete lead' }, { status: 500 })
  }
}
