'use server'

import { prisma } from '@repo/db'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'

export async function providePoints(formData: FormData) {
  const tournamentId = formData.get('tournamentId') as string
  const categoryId = formData.get('categoryId') as string
  const teamId = formData.get('teamId') as string | null
  const playerId = formData.get('playerId') as string | null
  const pointsStr = formData.get('points') as string

  if (!tournamentId || !categoryId || !pointsStr) {
    return { error: 'Tournament, Category, and Points are required.' }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Unauthorized' }
  }

  try {
    await prisma.pointEvent.create({
      data: {
        tournamentId,
        categoryId,
        teamId: teamId || null,
        playerId: playerId || null,
        points: parseInt(pointsStr, 10),
        createdBy: user.id
      }
    })
    
    revalidatePath('/points')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to award points' }
  }
}

export async function seedBasicData() {
  const existingCategories = await prisma.pointCategory.count()
  if (existingCategories === 0) {
    await prisma.pointCategory.createMany({
      data: [
        { code: 'WIN', label: 'Match Win', points: 10, appliesTo: 'TEAM' },
        { code: 'TIE', label: 'Match Tie', points: 5, appliesTo: 'TEAM' },
        { code: 'CENTURY', label: 'Century (100 Runs)', points: 5, appliesTo: 'PLAYER' },
        { code: 'FIVE_WICKET', label: 'Five-Wicket Haul', points: 5, appliesTo: 'PLAYER' },
      ]
    })
  }

  const existingSeasons = await prisma.season.count()
  if (existingSeasons === 0) {
    const season = await prisma.season.create({
      data: {
        name: 'Inaugural Season',
        startDate: new Date(),
        isActive: true
      }
    })

    await prisma.tournament.create({
      data: {
        seasonId: season.id,
        weekNumber: 1,
        matchDate: new Date(),
        notes: 'Week 1 Tournament'
      }
    })
  }

  revalidatePath('/points')
}
