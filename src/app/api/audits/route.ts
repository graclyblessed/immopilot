import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const DEMO_USER_ID = 'demo-user-id'

// GET - Fetch all audits
export async function GET() {
  try {
    const audits = await db.audit.findMany({
      where: { userId: DEMO_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json(audits)
  } catch (error) {
    console.error('Error fetching audits:', error)
    return NextResponse.json({ error: 'Failed to fetch audits' }, { status: 500 })
  }
}

// POST - Create a new audit
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const audit = await db.audit.create({
      data: {
        propertyUrl: data.propertyUrl || null,
        score: data.score || 0,
        issues: data.issues || null,
        suggestions: data.suggestions || null,
        status: data.status || 'pending',
        userId: DEMO_USER_ID
      }
    })
    
    await db.activity.create({
      data: {
        type: 'audit',
        title: `New audit created for: ${audit.propertyUrl || 'Property'}`,
        userId: DEMO_USER_ID
      }
    })
    
    return NextResponse.json(audit)
  } catch (error) {
    console.error('Error creating audit:', error)
    return NextResponse.json({ error: 'Failed to create audit' }, { status: 500 })
  }
}

// PUT - Update an audit
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    
    const audit = await db.audit.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(audit)
  } catch (error) {
    console.error('Error updating audit:', error)
    return NextResponse.json({ error: 'Failed to update audit' }, { status: 500 })
  }
}

// DELETE - Delete an audit
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Audit ID required' }, { status: 400 })
    }
    
    await db.audit.delete({
      where: { id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting audit:', error)
    return NextResponse.json({ error: 'Failed to delete audit' }, { status: 500 })
  }
}
