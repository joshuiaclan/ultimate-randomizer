import { Player, Team, TeamSettings, GenderFormat } from '@/types/player';

// Fisher-Yates shuffle
function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Calculate team score for balancing
function calculateTeamScore(team: Player[], settings: TeamSettings): number {
  let score = 0;

  if (settings.balanceBySkill) {
    score += team.reduce((sum, p) => sum + p.skillLevel, 0) * 10;
  }

  return score;
}

// Get gender requirements based on format
export function getGenderRequirements(format: GenderFormat): { maleMatching: number; femaleMatching: number } | null {
  switch (format) {
    case '4-3':
      return { maleMatching: 4, femaleMatching: 3 };
    case '5-2':
      return { maleMatching: 5, femaleMatching: 2 };
    case '3-3':
      return { maleMatching: 3, femaleMatching: 3 };
    case 'open':
      return null;
    default:
      return null;
  }
}

// Validate if players can form teams with given gender format
export function validateGenderBalance(
  players: Player[],
  numberOfTeams: number,
  format: GenderFormat
): { valid: boolean; message: string } {
  const requirements = getGenderRequirements(format);

  if (!requirements) {
    return { valid: true, message: 'Open format - no gender requirements' };
  }

  const maleMatchingPlayers = players.filter((p) => p.gender === 'male');
  const femaleMatchingPlayers = players.filter((p) => p.gender === 'female' || p.gender === 'non-binary');

  const neededMale = requirements.maleMatching * numberOfTeams;
  const neededFemale = requirements.femaleMatching * numberOfTeams;

  if (maleMatchingPlayers.length < neededMale) {
    return {
      valid: false,
      message: `Need ${neededMale} male-matching players for ${numberOfTeams} teams (${format} format), but only have ${maleMatchingPlayers.length}`,
    };
  }

  if (femaleMatchingPlayers.length < neededFemale) {
    return {
      valid: false,
      message: `Need ${neededFemale} female-matching players for ${numberOfTeams} teams (${format} format), but only have ${femaleMatchingPlayers.length}`,
    };
  }

  return { valid: true, message: `Valid for ${format} format` };
}

// Main team randomization function
export function randomizeTeams(players: Player[], settings: TeamSettings): Team[] {
  const { numberOfTeams, genderFormat, balanceByPosition } = settings;

  if (players.length < numberOfTeams) {
    throw new Error('Not enough players for the number of teams');
  }

  const requirements = getGenderRequirements(genderFormat);
  const teams: Player[][] = Array.from({ length: numberOfTeams }, () => []);

  if (requirements) {
    // Gender-based distribution for Hat Cup format
    const maleMatchingPlayers = shuffle(players.filter((p) => p.gender === 'male'));
    const femaleMatchingPlayers = shuffle(players.filter((p) => p.gender === 'female' || p.gender === 'non-binary'));

    // Distribute male-matching players
    distributePlayersBalanced(maleMatchingPlayers, teams, requirements.maleMatching, settings, balanceByPosition);

    // Distribute female-matching players
    distributePlayersBalanced(femaleMatchingPlayers, teams, requirements.femaleMatching, settings, balanceByPosition);
  } else {
    // Open format - just distribute evenly with balancing
    const shuffledPlayers = shuffle(players);
    const playersPerTeam = Math.floor(players.length / numberOfTeams);

    distributePlayersBalanced(shuffledPlayers, teams, playersPerTeam, settings, balanceByPosition);
  }

  // Create Team objects
  return teams.map((teamPlayers, index) => ({
    id: crypto.randomUUID(),
    name: `Team ${index + 1}`,
    players: teamPlayers,
    totalSkill: teamPlayers.reduce((sum, p) => sum + p.skillLevel, 0),
  }));
}

// Distribute players with skill balancing
function distributePlayersBalanced(
  players: Player[],
  teams: Player[][],
  targetPerTeam: number,
  settings: TeamSettings,
  balanceByPosition: boolean
): void {
  // Sort by skill for snake draft if balancing
  const sortedPlayers = settings.balanceBySkill
    ? [...players].sort((a, b) => b.skillLevel - a.skillLevel)
    : players;

  // Snake draft for balanced distribution
  let direction = 1;
  let teamIndex = 0;
  let assignedCounts = teams.map(() => 0);

  for (const player of sortedPlayers) {
    // Find team that needs more players and has lowest score
    let bestTeamIndex = -1;
    let bestScore = Infinity;

    for (let i = 0; i < teams.length; i++) {
      if (assignedCounts[i] >= targetPerTeam) continue;

      const currentScore = calculateTeamScore(teams[i], settings);

      // Also consider position balance if enabled
      let positionPenalty = 0;
      if (balanceByPosition) {
        const positionCount = teams[i].filter(p => p.position === player.position).length;
        positionPenalty = positionCount * 5;
      }

      const totalScore = currentScore + positionPenalty;

      if (totalScore < bestScore) {
        bestScore = totalScore;
        bestTeamIndex = i;
      }
    }

    if (bestTeamIndex === -1) {
      // All teams at target, find team with lowest score overall
      for (let i = 0; i < teams.length; i++) {
        const currentScore = calculateTeamScore(teams[i], settings);
        if (currentScore < bestScore) {
          bestScore = currentScore;
          bestTeamIndex = i;
        }
      }
    }

    if (bestTeamIndex !== -1) {
      teams[bestTeamIndex].push(player);
      assignedCounts[bestTeamIndex]++;
    }

    // Update for snake draft
    teamIndex += direction;
    if (teamIndex >= teams.length || teamIndex < 0) {
      direction *= -1;
      teamIndex += direction;
    }
  }
}

// Calculate statistics for display
export function calculateTeamStats(team: Team) {
  const { players } = team;

  const genderBreakdown = {
    male: players.filter(p => p.gender === 'male').length,
    female: players.filter(p => p.gender === 'female').length,
    'non-binary': players.filter(p => p.gender === 'non-binary').length,
  };

  const positionBreakdown = {
    handler: players.filter(p => p.position === 'handler').length,
    cutter: players.filter(p => p.position === 'cutter').length,
    hybrid: players.filter(p => p.position === 'hybrid').length,
  };

  return {
    totalPlayers: players.length,
    genderBreakdown,
    positionBreakdown,
    totalSkill: team.totalSkill,
    avgSkill: players.length > 0 ? team.totalSkill / players.length : 0,
  };
}
