import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const DEMO_USER_ID = 'demo-user-id'

// GET - Fetch user settings
export async function GET() {
  try {
    let settings = await db.userSettings.findUnique({
      where: { userId: DEMO_USER_ID }
    })
    
    if (!settings) {
      settings = await db.userSettings.create({
        data: {
          userId: DEMO_USER_ID,
          language: 'fr',
          timezone: 'Europe/Paris',
          emailNotifications: true,
          pushNotifications: true,
          twoFactorEnabled: false,
          aiModel: 'gpt-4',
          theme: 'light'
        }
      })
    }
    
    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 })
  }
}

// PUT - Update user settings
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    
    let settings = await db.userSettings.findUnique({
      where: { userId: DEMO_USER_ID }
    })
    
    if (!settings) {
      settings = await db.userSettings.create({
        data: {
          userId: DEMO_USER_ID,
          ...data
        }
      })
    } else {
      settings = await db.userSettings.update({
        where: { userId: DEMO_USER_ID },
        data
      })
    }
    
    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}
