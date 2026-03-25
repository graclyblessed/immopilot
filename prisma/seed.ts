import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const DEMO_USER_ID = 'demo-user-id'

async function main() {
  // Create demo user
  const user = await prisma.user.upsert({
    where: { id: DEMO_USER_ID },
    update: {},
    create: {
      id: DEMO_USER_ID,
      email: 'demo@immopilot.com',
      name: 'Demo User',
      role: 'admin'
    }
  })

  console.log('Created user:', user.email)

  // Create demo leads
  const leads = await Promise.all([
    prisma.lead.create({
      data: {
        name: 'Marie Dupont',
        email: 'marie.dupont@email.com',
        phone: '+33 6 12 34 56 78',
        source: 'Website',
        status: 'new',
        propertyType: 'Apartment',
        budget: '300000-400000',
        location: 'Paris 15ème',
        notes: 'Looking for a 2-bedroom apartment',
        score: 85,
        userId: DEMO_USER_ID
      }
    }),
    prisma.lead.create({
      data: {
        name: 'Jean Martin',
        email: 'jean.martin@email.com',
        phone: '+33 6 98 76 54 32',
        source: 'Chatbot',
        status: 'contacted',
        propertyType: 'House',
        budget: '500000-600000',
        location: 'Lyon',
        notes: 'Interested in a family house with garden',
        score: 72,
        userId: DEMO_USER_ID
      }
    }),
    prisma.lead.create({
      data: {
        name: 'Sophie Bernard',
        email: 'sophie.bernard@email.com',
        phone: '+33 6 55 44 33 22',
        source: 'Referral',
        status: 'qualified',
        propertyType: 'Villa',
        budget: '800000-1000000',
        location: 'Nice',
        notes: 'Looking for a vacation home by the sea',
        score: 95,
        userId: DEMO_USER_ID
      }
    }),
    prisma.lead.create({
      data: {
        name: 'Pierre Leroy',
        email: 'pierre.leroy@email.com',
        phone: '+33 6 11 22 33 44',
        source: 'Facebook',
        status: 'negotiation',
        propertyType: 'Apartment',
        budget: '200000-250000',
        location: 'Marseille',
        notes: 'First-time buyer, needs mortgage advice',
        score: 60,
        userId: DEMO_USER_ID
      }
    }),
    prisma.lead.create({
      data: {
        name: 'Claire Moreau',
        email: 'claire.moreau@email.com',
        phone: '+33 6 77 88 99 00',
        source: 'Website',
        status: 'new',
        propertyType: 'Loft',
        budget: '400000-500000',
        location: 'Bordeaux',
        notes: 'Artist looking for a live-work space',
        score: 78,
        userId: DEMO_USER_ID
      }
    }),
    prisma.lead.create({
      data: {
        name: 'Thomas Petit',
        email: 'thomas.petit@email.com',
        phone: '+33 6 44 55 66 77',
        source: 'Google Ads',
        status: 'contacted',
        propertyType: 'Apartment',
        budget: '150000-200000',
        location: 'Toulouse',
        notes: 'Student looking for investment property',
        score: 45,
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', leads.length, 'leads')

  // Create demo chatbots
  const chatbots = await Promise.all([
    prisma.chatbot.create({
      data: {
        name: 'Property Assistant',
        description: 'Main chatbot for property inquiries',
        status: 'active',
        config: JSON.stringify({
          greeting: 'Bonjour! Comment puis-je vous aider?',
          language: 'fr'
        }),
        userId: DEMO_USER_ID
      }
    }),
    prisma.chatbot.create({
      data: {
        name: 'Mortgage Advisor',
        description: 'Helps with financing questions',
        status: 'active',
        config: JSON.stringify({
          greeting: 'Bonjour! Je suis là pour vous aider avec vos questions de financement.',
          language: 'fr'
        }),
        userId: DEMO_USER_ID
      }
    }),
    prisma.chatbot.create({
      data: {
        name: 'Virtual Tour Guide',
        description: 'Guides users through virtual property tours',
        status: 'draft',
        config: JSON.stringify({
          greeting: 'Welcome to our virtual tour!',
          language: 'en'
        }),
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', chatbots.length, 'chatbots')

  // Create demo websites
  const websites = await Promise.all([
    prisma.website.create({
      data: {
        name: 'Immopilot Paris',
        domain: 'paris.immopilot.fr',
        status: 'live',
        template: 'modern',
        userId: DEMO_USER_ID
      }
    }),
    prisma.website.create({
      data: {
        name: 'Immopilot Lyon',
        domain: 'lyon.immopilot.fr',
        status: 'live',
        template: 'classic',
        userId: DEMO_USER_ID
      }
    }),
    prisma.website.create({
      data: {
        name: 'Luxury Properties',
        domain: 'luxury.immopilot.fr',
        status: 'draft',
        template: 'luxury',
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', websites.length, 'websites')

  // Create demo funnels
  const funnels = await Promise.all([
    prisma.funnel.create({
      data: {
        name: 'Lead Capture Funnel',
        description: 'Captures leads from landing pages',
        status: 'active',
        steps: JSON.stringify([
          { type: 'landing', name: 'Landing Page' },
          { type: 'form', name: 'Contact Form' },
          { type: 'thank-you', name: 'Thank You Page' }
        ]),
        userId: DEMO_USER_ID
      }
    }),
    prisma.funnel.create({
      data: {
        name: 'Property Inquiry Funnel',
        description: 'Qualifies property inquiries',
        status: 'active',
        steps: JSON.stringify([
          { type: 'property', name: 'Property Selection' },
          { type: 'questions', name: 'Qualifying Questions' },
          { type: 'schedule', name: 'Schedule Visit' }
        ]),
        userId: DEMO_USER_ID
      }
    }),
    prisma.funnel.create({
      data: {
        name: 'Newsletter Funnel',
        description: 'Newsletter subscription funnel',
        status: 'draft',
        steps: JSON.stringify([
          { type: 'popup', name: 'Exit Intent Popup' },
          { type: 'email', name: 'Email Capture' },
          { type: 'confirm', name: 'Confirmation' }
        ]),
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', funnels.length, 'funnels')

  // Create demo courses
  const courses = await Promise.all([
    prisma.course.create({
      data: {
        title: 'Real Estate Investment 101',
        description: 'Learn the basics of real estate investment',
        status: 'published',
        price: 99.99,
        modules: JSON.stringify([
          { title: 'Introduction', lessons: 3 },
          { title: 'Finding Properties', lessons: 5 },
          { title: 'Financing', lessons: 4 },
          { title: 'Closing the Deal', lessons: 3 }
        ]),
        userId: DEMO_USER_ID
      }
    }),
    prisma.course.create({
      data: {
        title: 'Property Management Masterclass',
        description: 'Everything you need to know about managing properties',
        status: 'published',
        price: 149.99,
        modules: JSON.stringify([
          { title: 'Getting Started', lessons: 4 },
          { title: 'Tenant Relations', lessons: 6 },
          { title: 'Maintenance', lessons: 5 },
          { title: 'Legal Aspects', lessons: 4 }
        ]),
        userId: DEMO_USER_ID
      }
    }),
    prisma.course.create({
      data: {
        title: 'Advanced Negotiation Techniques',
        description: 'Master the art of real estate negotiation',
        status: 'draft',
        price: 199.99,
        modules: JSON.stringify([
          { title: 'Psychology of Negotiation', lessons: 5 },
          { title: 'Tactics and Strategies', lessons: 8 }
        ]),
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', courses.length, 'courses')

  // Create demo AI calls
  const calls = await Promise.all([
    prisma.aiCall.create({
      data: {
        phoneNumber: '+33 6 12 34 56 78',
        status: 'completed',
        duration: 180,
        transcript: 'Lead expressed interest in a 2-bedroom apartment in Paris...',
        summary: 'Potential buyer for Paris property. Budget: 350K-400K. Preferred area: 15th arrondissement.',
        userId: DEMO_USER_ID
      }
    }),
    prisma.aiCall.create({
      data: {
        phoneNumber: '+33 6 98 76 54 32',
        status: 'completed',
        duration: 240,
        transcript: 'Discussed family requirements for a house in Lyon...',
        summary: 'Family of 4 looking for 4-bedroom house. Need garden. Budget: 500K-600K.',
        userId: DEMO_USER_ID
      }
    }),
    prisma.aiCall.create({
      data: {
        phoneNumber: '+33 6 55 44 33 22',
        status: 'pending',
        userId: DEMO_USER_ID
      }
    }),
    prisma.aiCall.create({
      data: {
        phoneNumber: '+33 6 11 22 33 44',
        status: 'in-progress',
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', calls.length, 'AI calls')

  // Create demo audits
  const audits = await Promise.all([
    prisma.audit.create({
      data: {
        propertyUrl: 'https://seloger.com/property/12345',
        score: 85,
        issues: JSON.stringify(['Missing floor plan', 'Limited photos']),
        suggestions: JSON.stringify(['Add virtual tour', 'Include neighborhood info']),
        status: 'completed',
        userId: DEMO_USER_ID
      }
    }),
    prisma.audit.create({
      data: {
        propertyUrl: 'https://leboncoin.fr/property/67890',
        score: 72,
        issues: JSON.stringify(['Unclear pricing', 'No energy rating']),
        suggestions: JSON.stringify(['Add DPE rating', 'Clarify additional fees']),
        status: 'completed',
        userId: DEMO_USER_ID
      }
    }),
    prisma.audit.create({
      data: {
        propertyUrl: 'https://logic-immo.com/property/11111',
        score: 0,
        status: 'pending',
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', audits.length, 'audits')

  // Create demo payments
  const payments = await Promise.all([
    prisma.payment.create({
      data: {
        amount: 99.99,
        currency: 'EUR',
        status: 'completed',
        paymentMethod: 'card',
        stripeId: 'pi_1234567890',
        userId: DEMO_USER_ID
      }
    }),
    prisma.payment.create({
      data: {
        amount: 149.99,
        currency: 'EUR',
        status: 'completed',
        paymentMethod: 'card',
        stripeId: 'pi_0987654321',
        userId: DEMO_USER_ID
      }
    }),
    prisma.payment.create({
      data: {
        amount: 49.99,
        currency: 'EUR',
        status: 'pending',
        paymentMethod: 'paypal',
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', payments.length, 'payments')

  // Create demo notifications
  const notifications = await Promise.all([
    prisma.notification.create({
      data: {
        title: 'New Lead',
        message: 'Marie Dupont submitted an inquiry',
        type: 'info',
        read: false,
        userId: DEMO_USER_ID
      }
    }),
    prisma.notification.create({
      data: {
        title: 'Call Completed',
        message: 'AI call with +33 6 12 34 56 78 finished',
        type: 'success',
        read: false,
        userId: DEMO_USER_ID
      }
    }),
    prisma.notification.create({
      data: {
        title: 'Course Enrollment',
        message: 'New student enrolled in Real Estate Investment 101',
        type: 'info',
        read: true,
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', notifications.length, 'notifications')

  // Create demo user settings
  const settings = await prisma.userSettings.upsert({
    where: { userId: DEMO_USER_ID },
    update: {},
    create: {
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

  console.log('Created settings for user')

  // Create demo activities
  const activities = await Promise.all([
    prisma.activity.create({
      data: {
        type: 'lead',
        title: 'New lead captured: Marie Dupont',
        description: 'Lead from Website contact form',
        userId: DEMO_USER_ID
      }
    }),
    prisma.activity.create({
      data: {
        type: 'call',
        title: 'AI call completed',
        description: 'Call with +33 6 12 34 56 78 - Duration: 3 minutes',
        userId: DEMO_USER_ID
      }
    }),
    prisma.activity.create({
      data: {
        type: 'chatbot',
        title: 'Chatbot conversation started',
        description: 'Property Assistant engaged with visitor',
        userId: DEMO_USER_ID
      }
    }),
    prisma.activity.create({
      data: {
        type: 'course',
        title: 'New course enrollment',
        description: 'Student enrolled in Real Estate Investment 101',
        userId: DEMO_USER_ID
      }
    }),
    prisma.activity.create({
      data: {
        type: 'audit',
        title: 'Property audit completed',
        description: 'Audit for seloger.com/property/12345 - Score: 85/100',
        userId: DEMO_USER_ID
      }
    }),
    prisma.activity.create({
      data: {
        type: 'website',
        title: 'Website deployed',
        description: 'Immopilot Paris is now live',
        userId: DEMO_USER_ID
      }
    }),
    prisma.activity.create({
      data: {
        type: 'funnel',
        title: 'Funnel activated',
        description: 'Lead Capture Funnel is now active',
        userId: DEMO_USER_ID
      }
    })
  ])

  console.log('Created', activities.length, 'activities')

  console.log('\n✅ Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
