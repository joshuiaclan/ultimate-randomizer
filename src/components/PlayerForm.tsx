'use client';

import { useState } from 'react';
import { Player, Gender, Position, SkillLevel } from '@/types/player';

interface PlayerFormProps {
  onAddPlayer: (player: Player) => void;
}

export default function PlayerForm({ onAddPlayer }: PlayerFormProps) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [position, setPosition] = useState<Position>('hybrid');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const player: Player = {
      id: crypto.randomUUID(),
      name: name.trim(),
      gender,
      position,
      skillLevel,
    };

    onAddPlayer(player);
    setName('');
    setSkillLevel(2);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Add Player</h2>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Name
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          placeholder="Enter player name"
          required
        />
      </div>

      <div>
        <label htmlFor="gender" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Gender
        </label>
        <select
          id="gender"
          value={gender}
          onChange={(e) => setGender(e.target.value as Gender)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="non-binary">Non-binary</option>
        </select>
      </div>

      <div>
        <label htmlFor="position" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Position
        </label>
        <select
          id="position"
          value={position}
          onChange={(e) => setPosition(e.target.value as Position)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="handler">Handler</option>
          <option value="cutter">Cutter</option>
          <option value="hybrid">Hybrid</option>
        </select>
      </div>

      <div>
        <label htmlFor="skill" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Skill Level (1-3)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            id="skill"
            value={skillLevel}
            onChange={(e) => setSkillLevel(parseInt(e.target.value) as SkillLevel)}
            min="1"
            max="3"
            className="flex-1"
          />
          <span className="w-8 text-center font-medium text-gray-900 dark:text-white">{skillLevel}</span>
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span>Beginner</span>
          <span>Intermediate</span>
          <span>Expert</span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
      >
        Add Player
      </button>
    </form>
  );
}
