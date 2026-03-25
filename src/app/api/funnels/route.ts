import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const DEMO_USER_ID = 'demo-user-id'

// GET - Fetch all funnels
export async function GET() {
  try {
    const funnels = await db.funnel.findMany({
      where: { userId: DEMO_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json(funnels)
  } catch (error) {
    console.error('Error fetching funnels:', error)
    return NextResponse.json({ error: 'Failed to fetch funnels' }, { status: 500 })
  }
}

// POST - Create a new funnel
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const funnel = await db.funnel.create({
      data: {
        name: data.name,
        description: data.description || null,
        status: data.status || 'draft',
        steps: data.steps || null,
        userId: DEMO_USER_ID
      }
    })
    
    await db.activity.create({
      data: {
        type: 'funnel',
        title: `New funnel created: ${funnel.name}`,
        userId: DEMO_USER_ID
      }
    })
    
    return NextResponse.json(funnel)
  } catch (error) {
    console.error('Error creating funnel:', error)
    return NextResponse.json({ error: 'Failed to create funnel' }, { status: 500 })
  }
}

// PUT - Update a funnel
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    
    const funnel = await db.funnel.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(funnel)
  } catch (error) {
    console.error('Error updating funnel:', error)
    return NextResponse.json({ error: 'Failed to update funnel' }, { status: 500 })
  }
}

// DELETE - Delete a funnel
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Funnel ID required' }, { status: 400 })
    }
    
    await db.funnel.delete({
      where: { id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting funnel:', error)
    return NextResponse.json({ error: 'Failed to delete funnel' }, { status: 500 })
  }
}
