import { prisma } from '@repo/db'
import { CreatePlayerForm } from '@/components/CreatePlayerForm'

export default async function PlayersPage() {
  const players = await prisma.player.findMany({
    orderBy: { name: 'asc' },
    include: { team: true }
  })

  const teams = await prisma.team.findMany({
    orderBy: { name: 'asc' },
    select: { id: true, name: true }
  })

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Players</h1>
          <p className="text-gray-500 mt-1">Manage players and assign them to teams</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {players.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No players found. Add one to get started!
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {players.map((player) => (
                  <li key={player.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {player.photoUrl ? (
                        <img src={player.photoUrl} alt={player.name} className="w-10 h-10 rounded-full object-cover bg-gray-100" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                          {player.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">{player.name}</h4>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                          <span className="inline-block w-2 h-2 rounded-full bg-blue-500"></span>
                          {player.team.name}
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
          <CreatePlayerForm teams={teams} />
        </div>
      </div>
    </div>
  )
}
