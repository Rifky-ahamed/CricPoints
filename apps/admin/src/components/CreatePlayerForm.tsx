'use client'

import { useActionState } from 'react'
import { createPlayer } from '@/app/(dashboard)/players/actions'

const initialState = {
  error: null as string | null,
  success: false as boolean
}

type Team = {
  id: string
  name: string
}

export function CreatePlayerForm({ teams }: { teams: Team[] }) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: typeof initialState, formData: FormData) => {
      const result = await createPlayer(formData)
      if (result.error) return { error: result.error, success: false }
      return { error: null, success: true }
    },
    initialState
  )

  return (
    <form action={formAction} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Player</h3>
      
      {state.error && (
        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
          {state.error}
        </div>
      )}
      
      {state.success && (
        <div className="p-3 bg-green-50 text-green-600 text-sm rounded-lg border border-green-100">
          Player added successfully!
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Player Name *</label>
        <input 
          type="text" 
          name="name" 
          required 
          className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
          placeholder="e.g. John Doe"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Select Team *</label>
        <select 
          name="teamId" 
          required
          className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 sm:text-sm bg-white"
        >
          <option value="" disabled selected>-- Select a Team --</option>
          {teams.map(team => (
            <option key={team.id} value={team.id}>{team.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL (optional)</label>
        <input 
          type="url" 
          name="photoUrl" 
          className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
          placeholder="https://example.com/photo.png"
        />
      </div>

      <button 
        type="submit" 
        disabled={isPending || teams.length === 0}
        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:opacity-50 transition-colors"
      >
        {isPending ? 'Adding...' : 'Add Player'}
      </button>
    </form>
  )
}
