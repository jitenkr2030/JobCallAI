import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        bio: true,
        role: true,
        status: true,
        createdAt: true,
        company: {
          select: {
            name: true
          }
        }
      }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const profile = {
      ...user,
      companyName: user.company?.name,
      joinedAt: user.createdAt
    }

    return NextResponse.json(profile)
  } catch (error) {
    console.error('Error fetching profile:', error)
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { name, email, phone, bio, company } = body

    // Update user profile
    const updatedUser = await db.user.update({
      where: { id: session.user.id },
      data: {
        name,
        email,
        phone,
        bio
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        bio: true,
        role: true,
        status: true,
        createdAt: true,
        company: {
          select: {
            name: true
          }
        }
      }
    })

    // Update company if provided and user is company admin
    if (company && (session.user.role === 'COMPANY_ADMIN' || session.user.role === 'HR_MANAGER')) {
      if (updatedUser.companyId) {
        await db.company.update({
          where: { id: updatedUser.companyId },
          data: { name: company }
        })
      } else {
        const newCompany = await db.company.create({
          data: {
            name: company,
            adminId: session.user.id
          }
        })
        await db.user.update({
          where: { id: session.user.id },
          data: { companyId: newCompany.id }
        })
      }
    }

    const profile = {
      ...updatedUser,
      companyName: updatedUser.company?.name,
      joinedAt: updatedUser.createdAt
    }

    return NextResponse.json(profile)
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}