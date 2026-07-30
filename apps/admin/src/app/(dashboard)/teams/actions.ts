'use server'

import { prisma } from '@repo/db'
import { revalidatePath } from 'next/cache'

export async function createTeam(formData: FormData) {
  const name = formData.get('name') as string
  const logoUrl = formData.get('logoUrl') as string | null

  if (!name || name.trim() === '') {
    return { error: 'Team name is required' }
  }

  try {
    await prisma.team.create({
      data: {
        name: name.trim(),
        logoUrl: logoUrl && logoUrl.trim() !== '' ? logoUrl.trim() : null,
      }
    })
    
    revalidatePath('/teams')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to create team' }
  }
}
