import { prisma, Prisma } from '@repo/db'

type PointEventWithRelations = Prisma.PointEventGetPayload<{
  include: {
    team: true
    player: true
    category: true
    tournament: true
  }
}>

import { ProvidePointsForm } from '@/components/ProvidePointsForm'
import { seedBasicData } from './actions'

export default async function PointsPage() {
  const tournaments = await prisma.tournament.findMany({
    include: { season: true },
    orderBy: [{ matchDate: 'desc' }]
  })

  const categories = await prisma.pointCategory.findMany({
    orderBy: { label: 'asc' }
  })

  const teams = await prisma.team.findMany({
    orderBy: { name: 'asc' },
    include: { players: true }
  })

  const recentPoints = await prisma.pointEvent.findMany({
    take: 10,
    orderBy: { awardedAt: 'desc' },
    include: {
      team: true,
      player: true,
      category: true,
      tournament: true
    }
  })

  // Determine if we need to show the Seed Data button
  const needsSeeding = tournaments.length === 0 || categories.length === 0

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Points Management</h1>
          <p className="text-gray-500 mt-1">Award and track points for teams and players</p>
        </div>
        
        {needsSeeding && (
          <form action={seedBasicData}>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
              Initialize Test Data (Categories & Season)
            </button>
          </form>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h3 className="text-sm font-medium text-gray-700">Recent Point Events</h3>
            </div>
            {recentPoints.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No points awarded yet.
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {recentPoints.map((event: PointEventWithRelations) => (
                  <li key={event.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {event.category.label}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {event.team?.name} {event.player ? `• ${event.player.name}` : ''}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          +{event.points} pts
                        </span>
                        <p className="text-xs text-gray-400 mt-1">
                          Week {event.tournament.weekNumber}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          {needsSeeding ? (
            <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
              <h3 className="text-yellow-800 font-medium mb-2">Setup Required</h3>
              <p className="text-sm text-yellow-700">
                You must initialize basic data (Tournament & Categories) before awarding points. Click the button at the top right.
              </p>
            </div>
          ) : (
            <ProvidePointsForm tournaments={tournaments} categories={categories} teams={teams} />
          )}
        </div>
      </div>
    </div>
  )
}
