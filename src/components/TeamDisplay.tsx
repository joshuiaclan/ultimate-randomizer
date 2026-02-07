'use client';

import { Team } from '@/types/player';
import { calculateTeamStats } from '@/utils/teamRandomizer';

interface TeamDisplayProps {
  teams: Team[];
}

const genderEmoji: Record<string, string> = {
  male: '♂️',
  female: '♀️',
  'non-binary': '⚧️',
};

const positionColors: Record<string, string> = {
  handler: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  cutter: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  hybrid: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
};

export default function TeamDisplay({ teams }: TeamDisplayProps) {
  if (teams.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Generated Teams</h2>

      {/* Team comparison stats */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 overflow-x-auto">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Team Comparison</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600 dark:text-gray-400 border-b dark:border-gray-700">
              <th className="pb-2 pr-4">Team</th>
              <th className="pb-2 pr-4">Players</th>
              <th className="pb-2 pr-4">Avg Skill</th>
              <th className="pb-2 pr-4">Handlers</th>
              <th className="pb-2 pr-4">Cutters</th>
              <th className="pb-2">Hybrids</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((team) => {
              const stats = calculateTeamStats(team);
              return (
                <tr key={team.id} className="border-b dark:border-gray-700 last:border-0">
                  <td className="py-2 pr-4 font-medium text-gray-900 dark:text-white">{team.name}</td>
                  <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">{stats.totalPlayers}</td>
                  <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">{stats.avgSkill.toFixed(1)}</td>
                  <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">{stats.positionBreakdown.handler}</td>
                  <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">{stats.positionBreakdown.cutter}</td>
                  <td className="py-2 text-gray-700 dark:text-gray-300">{stats.positionBreakdown.hybrid}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Individual team cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => {
          const stats = calculateTeamStats(team);
          return (
            <div key={team.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{team.name}</h3>
                <div className="flex gap-2 text-xs">
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                    ♂️ {stats.genderBreakdown.male}
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-2 py-1 rounded">
                    ♀️ {stats.genderBreakdown.female}
                  </span>
                  {stats.genderBreakdown['non-binary'] > 0 && (
                    <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded">
                      ⚧️ {stats.genderBreakdown['non-binary']}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex gap-4 text-xs text-gray-600 dark:text-gray-400 mb-3">
                <span>Avg Skill: {stats.avgSkill.toFixed(1)}</span>
              </div>

              <div className="space-y-2">
                {team.players.map((player) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{genderEmoji[player.gender]}</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{player.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-1.5 py-0.5 rounded ${positionColors[player.position]}`}>
                        {player.position.charAt(0).toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        S{player.skillLevel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
