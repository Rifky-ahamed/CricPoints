import { prisma } from '@repo/db'
import { CreateTeamForm } from '@/components/CreateTeamForm'

export default async function TeamsPage() {
  const teams = await prisma.team.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { players: true } } }
  })

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Teams</h1>
          <p className="text-gray-500 mt-1">Manage all participating teams</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {teams.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No teams found. Create one to get started!
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {teams.map((team: any) => (
                  <li key={team.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {team.logoUrl ? (
                        <img src={team.logoUrl} alt={team.name} className="w-10 h-10 rounded-full object-cover bg-gray-100" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                          {team.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">{team.name}</h4>
                        <p className="text-xs text-gray-500">{team._count.players} players</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <CreateTeamForm />
        </div>
      </div>
    </div>
  )
}
