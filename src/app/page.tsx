'use client';

import { useState } from 'react';
import { Player, Team, TeamSettings } from '@/types/player';
import PlayerForm from '@/components/PlayerForm';
import PlayerList from '@/components/PlayerList';
import TeamSettingsComponent from '@/components/TeamSettings';
import TeamDisplay from '@/components/TeamDisplay';
import FileImport from '@/components/FileImport';
import { randomizeTeams, validateGenderBalance } from '@/utils/teamRandomizer';

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [settings, setSettings] = useState<TeamSettings>({
    numberOfTeams: 2,
    genderFormat: 'open',
    balanceBySkill: true,
    balanceByPosition: true,
  });

  const handleAddPlayer = (player: Player) => {
    setPlayers((prev) => [...prev, player]);
    setError(null);
  };

  const handleRemovePlayer = (id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
    setError(null);
  };

  const handleRandomize = () => {
    setError(null);

    if (players.length < settings.numberOfTeams) {
      setError(`Need at least ${settings.numberOfTeams} players for ${settings.numberOfTeams} teams`);
      return;
    }

    // Validate gender balance for Hat Cup format
    const validation = validateGenderBalance(players, settings.numberOfTeams, settings.genderFormat);
    if (!validation.valid) {
      setError(validation.message);
      return;
    }

    try {
      const randomizedTeams = randomizeTeams(players, settings);
      setTeams(randomizedTeams);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to randomize teams');
    }
  };

  const handleClearTeams = () => {
    setTeams([]);
  };

  const handleImportPlayers = (importedPlayers: Player[]) => {
    setPlayers((prev) => [...prev, ...importedPlayers]);
    setError(null);
  };

  const handleAddSamplePlayers = () => {
    const samplePlayers: Player[] = [
      { id: crypto.randomUUID(), name: 'Alex', gender: 'male', position: 'handler', skillLevel: 3 },
      { id: crypto.randomUUID(), name: 'Jordan', gender: 'female', position: 'cutter', skillLevel: 2 },
      { id: crypto.randomUUID(), name: 'Taylor', gender: 'male', position: 'cutter', skillLevel: 3 },
      { id: crypto.randomUUID(), name: 'Morgan', gender: 'female', position: 'handler', skillLevel: 1 },
      { id: crypto.randomUUID(), name: 'Casey', gender: 'male', position: 'hybrid', skillLevel: 3 },
      { id: crypto.randomUUID(), name: 'Riley', gender: 'female', position: 'cutter', skillLevel: 3 },
      { id: crypto.randomUUID(), name: 'Sam', gender: 'male', position: 'handler', skillLevel: 1 },
      { id: crypto.randomUUID(), name: 'Quinn', gender: 'female', position: 'hybrid', skillLevel: 2 },
      { id: crypto.randomUUID(), name: 'Drew', gender: 'male', position: 'cutter', skillLevel: 3 },
      { id: crypto.randomUUID(), name: 'Jamie', gender: 'female', position: 'handler', skillLevel: 3 },
      { id: crypto.randomUUID(), name: 'Chris', gender: 'male', position: 'hybrid', skillLevel: 2 },
      { id: crypto.randomUUID(), name: 'Pat', gender: 'female', position: 'cutter', skillLevel: 2 },
      { id: crypto.randomUUID(), name: 'Blake', gender: 'male', position: 'handler', skillLevel: 3 },
      { id: crypto.randomUUID(), name: 'Avery', gender: 'female', position: 'hybrid', skillLevel: 1 },
    ];
    setPlayers((prev) => [...prev, ...samplePlayers]);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <header className="bg-blue-600 dark:bg-blue-800 text-white py-6 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold">Ultimate Frisbee Team Randomizer</h1>
          <p className="text-blue-100 mt-1">Balance teams by skill, position, and gender format</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left column - Add players */}
          <div className="space-y-6">
            <PlayerForm onAddPlayer={handleAddPlayer} />
            <FileImport onImportPlayers={handleImportPlayers} />
            <TeamSettingsComponent settings={settings} onSettingsChange={setSettings} />

            {/* Action buttons */}
            <div className="space-y-3">
              <button
                onClick={handleRandomize}
                disabled={players.length < settings.numberOfTeams}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 text-lg"
              >
                Randomize Teams
              </button>

              {teams.length > 0 && (
                <button
                  onClick={handleClearTeams}
                  className="w-full bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Clear Teams
                </button>
              )}

              <button
                onClick={handleAddSamplePlayers}
                className="w-full border border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              >
                Add Sample Players (14)
              </button>
            </div>

            {error && (
              <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}
          </div>

          {/* Right column - Player list and teams */}
          <div className="lg:col-span-2 space-y-6">
            <PlayerList players={players} onRemovePlayer={handleRemovePlayer} />

            {teams.length > 0 && <TeamDisplay teams={teams} />}
          </div>
        </div>
      </main>

      <footer className="bg-gray-200 dark:bg-gray-800 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>Hat Cup Gender Formats: 4-3, 5-2, 3-3, or Open</p>
          <p className="mt-1">Teams are balanced using a snake draft algorithm based on selected criteria</p>
        </div>
      </footer>
    </div>
  );
}
