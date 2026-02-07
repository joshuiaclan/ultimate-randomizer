'use client';

import { Player } from '@/types/player';

interface PlayerListProps {
  players: Player[];
  onRemovePlayer: (id: string) => void;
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

export default function PlayerList({ players, onRemovePlayer }: PlayerListProps) {
  if (players.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Players ({players.length})</h2>
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
          No players added yet. Add players using the form.
        </p>
      </div>
    );
  }

  const maleCount = players.filter((p) => p.gender === 'male').length;
  const femaleCount = players.filter((p) => p.gender === 'female').length;
  const nonBinaryCount = players.filter((p) => p.gender === 'non-binary').length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Players ({players.length})</h2>
        <div className="flex gap-3 text-sm text-gray-600 dark:text-gray-400">
          <span>♂️ {maleCount}</span>
          <span>♀️ {femaleCount}</span>
          {nonBinaryCount > 0 && <span>⚧️ {nonBinaryCount}</span>}
        </div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {players.map((player) => (
          <div
            key={player.id}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">{genderEmoji[player.gender]}</span>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{player.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${positionColors[player.position]}`}>
                    {player.position}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Skill: {player.skillLevel}/3
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onRemovePlayer(player.id)}
              className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-1"
              aria-label={`Remove ${player.name}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
