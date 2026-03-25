import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const DEMO_USER_ID = 'demo-user-id'

// GET - Fetch all AI calls
export async function GET() {
  try {
    const calls = await db.aiCall.findMany({
      where: { userId: DEMO_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json(calls)
  } catch (error) {
    console.error('Error fetching calls:', error)
    return NextResponse.json({ error: 'Failed to fetch calls' }, { status: 500 })
  }
}

// POST - Create a new AI call
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const call = await db.aiCall.create({
      data: {
        phoneNumber: data.phoneNumber,
        status: data.status || 'pending',
        duration: data.duration || null,
        recording: data.recording || null,
        transcript: data.transcript || null,
        summary: data.summary || null,
        userId: DEMO_USER_ID
      }
    })
    
    await db.activity.create({
      data: {
        type: 'call',
        title: `New AI call scheduled: ${call.phoneNumber}`,
        userId: DEMO_USER_ID
      }
    })
    
    return NextResponse.json(call)
  } catch (error) {
    console.error('Error creating call:', error)
    return NextResponse.json({ error: 'Failed to create call' }, { status: 500 })
  }
}

// PUT - Update an AI call
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    
    const call = await db.aiCall.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(call)
  } catch (error) {
    console.error('Error updating call:', error)
    return NextResponse.json({ error: 'Failed to update call' }, { status: 500 })
  }
}

// DELETE - Delete an AI call
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Call ID required' }, { status: 400 })
    }
    
    await db.aiCall.delete({
      where: { id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting call:', error)
    return NextResponse.json({ error: 'Failed to delete call' }, { status: 500 })
  }
}
