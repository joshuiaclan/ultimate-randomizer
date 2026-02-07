'use client';

import { useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import { Player, Gender, Position, SkillLevel } from '@/types/player';

interface FileImportProps {
  onImportPlayers: (players: Player[]) => void;
}

interface RawPlayerData {
  name?: string;
  Name?: string;
  gender?: string;
  Gender?: string;
  position?: string;
  Position?: string;
  skillLevel?: number | string;
  SkillLevel?: number | string;
  skill_level?: number | string;
  skill?: number | string;
  Skill?: number | string;
}

function normalizeGender(value: string | undefined): Gender {
  if (!value) return 'male';
  const lower = value.toLowerCase().trim();
  if (lower === 'female' || lower === 'f' || lower === 'woman' || lower === 'w') return 'female';
  if (lower === 'non-binary' || lower === 'nonbinary' || lower === 'nb' || lower === 'other') return 'non-binary';
  return 'male';
}

function normalizePosition(value: string | undefined): Position {
  if (!value) return 'hybrid';
  const lower = value.toLowerCase().trim();
  if (lower === 'handler' || lower === 'h') return 'handler';
  if (lower === 'cutter' || lower === 'c') return 'cutter';
  return 'hybrid';
}

function normalizeSkillLevel(value: number | string | undefined): SkillLevel {
  if (!value) return 2;
  const num = typeof value === 'string' ? parseInt(value, 10) : value;
  if (isNaN(num) || num < 1) return 1;
  if (num > 3) return 3;
  return num as SkillLevel;
}

export default function FileImport({ onImportPlayers }: FileImportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const processData = (data: RawPlayerData[]): Player[] => {
    const players: Player[] = [];

    for (const row of data) {
      const name = row.name || row.Name;
      if (!name || typeof name !== 'string' || !name.trim()) continue;

      const player: Player = {
        id: crypto.randomUUID(),
        name: name.trim(),
        gender: normalizeGender(row.gender || row.Gender),
        position: normalizePosition(row.position || row.Position),
        skillLevel: normalizeSkillLevel(
          row.skillLevel || row.SkillLevel || row.skill_level || row.skill || row.Skill
        ),
      };

      players.push(player);
    }

    return players;
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setSuccess(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });

      // Get the first sheet
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // Convert to JSON
      const data = XLSX.utils.sheet_to_json<RawPlayerData>(worksheet);

      if (data.length === 0) {
        setError('No data found in the file. Make sure the file has a header row.');
        return;
      }

      const players = processData(data);

      if (players.length === 0) {
        setError('No valid players found. Make sure there is a "name" or "Name" column.');
        return;
      }

      onImportPlayers(players);
      setSuccess(`Successfully imported ${players.length} player${players.length !== 1 ? 's' : ''}!`);

      // Reset the file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      setError(`Failed to parse file: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const downloadTemplate = () => {
    const templateData = [
      {
        name: 'Example Player',
        gender: 'male',
        position: 'handler',
        skillLevel: 3,
      },
      {
        name: 'Another Player',
        gender: 'female',
        position: 'cutter',
        skillLevel: 2,
      },
    ];

    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Players');

    // Generate and download
    XLSX.writeFile(workbook, 'player_template.xlsx');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Import Players</h2>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".xlsx,.xls,.csv"
        className="hidden"
      />

      <div className="space-y-3">
        <button
          onClick={handleButtonClick}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z"
              clipRule="evenodd"
            />
          </svg>
          Import Excel/CSV File
        </button>

        <button
          onClick={downloadTemplate}
          className="w-full text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 underline"
        >
          Download Template File
        </button>
      </div>

      {error && (
        <div className="mt-3 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-400 px-3 py-2 rounded text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="mt-3 bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-400 px-3 py-2 rounded text-sm">
          {success}
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        <p className="font-medium mb-1">Supported columns:</p>
        <ul className="list-disc list-inside space-y-0.5">
          <li><strong>name</strong> (required)</li>
          <li><strong>gender</strong>: male/m, female/f, non-binary/nb</li>
          <li><strong>position</strong>: handler/h, cutter/c, hybrid</li>
          <li><strong>skillLevel</strong> or <strong>skill</strong>: 1-3</li>
        </ul>
      </div>
    </div>
  );
}
