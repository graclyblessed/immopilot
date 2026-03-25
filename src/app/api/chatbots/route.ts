import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const DEMO_USER_ID = 'demo-user-id'

// GET - Fetch all chatbots
export async function GET() {
  try {
    const chatbots = await db.chatbot.findMany({
      where: { userId: DEMO_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json(chatbots)
  } catch (error) {
    console.error('Error fetching chatbots:', error)
    return NextResponse.json({ error: 'Failed to fetch chatbots' }, { status: 500 })
  }
}

// POST - Create a new chatbot
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const chatbot = await db.chatbot.create({
      data: {
        name: data.name,
        description: data.description || null,
        status: data.status || 'draft',
        config: data.config || null,
        userId: DEMO_USER_ID
      }
    })
    
    await db.activity.create({
      data: {
        type: 'chatbot',
        title: `New chatbot created: ${chatbot.name}`,
        userId: DEMO_USER_ID
      }
    })
    
    return NextResponse.json(chatbot)
  } catch (error) {
    console.error('Error creating chatbot:', error)
    return NextResponse.json({ error: 'Failed to create chatbot' }, { status: 500 })
  }
}

// PUT - Update a chatbot
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    
    const chatbot = await db.chatbot.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(chatbot)
  } catch (error) {
    console.error('Error updating chatbot:', error)
    return NextResponse.json({ error: 'Failed to update chatbot' }, { status: 500 })
  }
}

// DELETE - Delete a chatbot
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Chatbot ID required' }, { status: 400 })
    }
    
    await db.chatbot.delete({
      where: { id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting chatbot:', error)
    return NextResponse.json({ error: 'Failed to delete chatbot' }, { status: 500 })
  }
}
