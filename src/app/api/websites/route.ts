import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const DEMO_USER_ID = 'demo-user-id'

// GET - Fetch all websites
export async function GET() {
  try {
    const websites = await db.website.findMany({
      where: { userId: DEMO_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json(websites)
  } catch (error) {
    console.error('Error fetching websites:', error)
    return NextResponse.json({ error: 'Failed to fetch websites' }, { status: 500 })
  }
}

// POST - Create a new website
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const website = await db.website.create({
      data: {
        name: data.name,
        domain: data.domain || null,
        status: data.status || 'draft',
        template: data.template || null,
        content: data.content || null,
        userId: DEMO_USER_ID
      }
    })
    
    await db.activity.create({
      data: {
        type: 'website',
        title: `New website created: ${website.name}`,
        userId: DEMO_USER_ID
      }
    })
    
    return NextResponse.json(website)
  } catch (error) {
    console.error('Error creating website:', error)
    return NextResponse.json({ error: 'Failed to create website' }, { status: 500 })
  }
}

// PUT - Update a website
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    
    const website = await db.website.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(website)
  } catch (error) {
    console.error('Error updating website:', error)
    return NextResponse.json({ error: 'Failed to update website' }, { status: 500 })
  }
}

// DELETE - Delete a website
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Website ID required' }, { status: 400 })
    }
    
    await db.website.delete({
      where: { id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting website:', error)
    return NextResponse.json({ error: 'Failed to delete website' }, { status: 500 })
  }
}
