import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const DEMO_USER_ID = 'demo-user-id'

// GET - Fetch all courses
export async function GET() {
  try {
    const courses = await db.course.findMany({
      where: { userId: DEMO_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json(courses)
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 })
  }
}

// POST - Create a new course
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const course = await db.course.create({
      data: {
        title: data.title,
        description: data.description || null,
        status: data.status || 'draft',
        modules: data.modules || null,
        price: data.price || 0,
        userId: DEMO_USER_ID
      }
    })
    
    await db.activity.create({
      data: {
        type: 'course',
        title: `New course created: ${course.title}`,
        userId: DEMO_USER_ID
      }
    })
    
    return NextResponse.json(course)
  } catch (error) {
    console.error('Error creating course:', error)
    return NextResponse.json({ error: 'Failed to create course' }, { status: 500 })
  }
}

// PUT - Update a course
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    
    const course = await db.course.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(course)
  } catch (error) {
    console.error('Error updating course:', error)
    return NextResponse.json({ error: 'Failed to update course' }, { status: 500 })
  }
}

// DELETE - Delete a course
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Course ID required' }, { status: 400 })
    }
    
    await db.course.delete({
      where: { id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting course:', error)
    return NextResponse.json({ error: 'Failed to delete course' }, { status: 500 })
  }
}
