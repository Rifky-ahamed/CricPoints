'use client'

import { useActionState, useState } from 'react'
import { providePoints } from '@/app/(dashboard)/points/actions'

const initialState = {
  error: null as string | null,
  success: false as boolean
}

type Tournament = { id: string, weekNumber: number, season: { name: string } }
type Category = { id: string, label: string, points: number, appliesTo: string }
type Team = { id: string, name: string, players: { id: string, name: string }[] }

export function ProvidePointsForm({
  tournaments,
  categories,
  teams
}: {
  tournaments: Tournament[]
  categories: Category[]
  teams: Team[]
}) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: typeof initialState, formData: FormData) => {
      const result = await providePoints(formData)
      if (result.error) return { error: result.error, success: false }
      return { error: null, success: true }
    },
    initialState
  )

  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  const [selectedTeamId, setSelectedTeamId] = useState('')

  const selectedCategory = categories.find(c => c.id === selectedCategoryId)
  const selectedTeam = teams.find(t => t.id === selectedTeamId)
  
  // Update points input automatically when category changes
  const defaultPoints = selectedCategory?.points || 0

  return (
    <form action={formAction} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Award Points</h3>
      
      {state.error && (
        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
          {state.error}
        </div>
      )}
      
      {state.success && (
        <div className="p-3 bg-green-50 text-green-600 text-sm rounded-lg border border-green-100">
          Points awarded successfully!
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tournament Week *</label>
        <select 
          name="tournamentId" 
          required
          className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 sm:text-sm bg-white"
        >
          {tournaments.map(t => (
            <option key={t.id} value={t.id}>Week {t.weekNumber} ({t.season.name})</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
        <select 
          name="categoryId" 
          required
          value={selectedCategoryId}
          onChange={(e) => setSelectedCategoryId(e.target.value)}
          className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 sm:text-sm bg-white"
        >
          <option value="" disabled>-- Select Category --</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.label} ({c.points} pts) - {c.appliesTo}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Team *</label>
        <select 
          name="teamId" 
          required
          value={selectedTeamId}
          onChange={(e) => setSelectedTeamId(e.target.value)}
          className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 sm:text-sm bg-white"
        >
          <option value="" disabled>-- Select Team --</option>
          {teams.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      {selectedCategory?.appliesTo === 'PLAYER' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Player *</label>
          <select 
            name="playerId" 
            required
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 sm:text-sm bg-white"
          >
            <option value="" disabled selected>-- Select Player --</option>
            {selectedTeam?.players.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
            {selectedTeam?.players.length === 0 && (
              <option value="" disabled>No players in this team</option>
            )}
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Points Value *</label>
        <input 
          type="number" 
          name="points" 
          required 
          defaultValue={defaultPoints}
          key={defaultPoints} // force re-render when default changes
          className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
        />
      </div>

      <button 
        type="submit" 
        disabled={isPending || tournaments.length === 0 || categories.length === 0 || teams.length === 0}
        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:opacity-50 transition-colors"
      >
        {isPending ? 'Awarding...' : 'Award Points'}
      </button>
    </form>
  )
}
