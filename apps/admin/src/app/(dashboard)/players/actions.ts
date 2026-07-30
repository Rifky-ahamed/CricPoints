'use server'

import { prisma } from '@repo/db'
import { revalidatePath } from 'next/cache'

export async function createPlayer(formData: FormData) {
  const name = formData.get('name') as string
  const teamId = formData.get('teamId') as string
  const photoUrl = formData.get('photoUrl') as string | null

  if (!name || name.trim() === '') {
    return { error: 'Player name is required' }
  }
  
  if (!teamId || teamId.trim() === '') {
    return { error: 'Team is required' }
  }

  try {
    await prisma.player.create({
      data: {
        name: name.trim(),
        teamId: teamId,
        photoUrl: photoUrl && photoUrl.trim() !== '' ? photoUrl.trim() : null,
      }
    })
    
    revalidatePath('/players')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to add player' }
  }
}
