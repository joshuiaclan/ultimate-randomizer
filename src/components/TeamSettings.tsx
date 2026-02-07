'use client';

import { TeamSettings as TeamSettingsType, GenderFormat } from '@/types/player';

interface TeamSettingsProps {
  settings: TeamSettingsType;
  onSettingsChange: (settings: TeamSettingsType) => void;
}

const genderFormatDescriptions: Record<GenderFormat, string> = {
  '4-3': '4 male-matching + 3 female-matching (7v7)',
  '5-2': '5 male-matching + 2 female-matching (7v7)',
  '3-3': '3 male-matching + 3 female-matching (6v6)',
  'open': 'No gender requirements',
};

export default function TeamSettingsComponent({ settings, onSettingsChange }: TeamSettingsProps) {
  const updateSetting = <K extends keyof TeamSettingsType>(key: K, value: TeamSettingsType[K]) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Team Settings</h2>

      <div>
        <label htmlFor="numTeams" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Number of Teams
        </label>
        <input
          type="number"
          id="numTeams"
          value={settings.numberOfTeams}
          onChange={(e) => updateSetting('numberOfTeams', Math.max(2, parseInt(e.target.value) || 2))}
          min="2"
          max="20"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div>
        <label htmlFor="genderFormat" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Gender Format (Hat Cup)
        </label>
        <select
          id="genderFormat"
          value={settings.genderFormat}
          onChange={(e) => updateSetting('genderFormat', e.target.value as GenderFormat)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
        >
          {Object.entries(genderFormatDescriptions).map(([format, description]) => (
            <option key={format} value={format}>
              {format === 'open' ? 'Open' : format} - {description}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Hat Cup formats define required gender ratios per team on the field
        </p>
      </div>

      <div className="space-y-3 pt-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Balancing Options
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.balanceBySkill}
            onChange={(e) => updateSetting('balanceBySkill', e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 dark:focus:ring-blue-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">Balance by skill level</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.balanceByPosition}
            onChange={(e) => updateSetting('balanceByPosition', e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 dark:focus:ring-blue-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">Balance by position (handler/cutter/hybrid)</span>
        </label>
      </div>
    </div>
  );
}
