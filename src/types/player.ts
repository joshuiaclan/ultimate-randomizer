export type Gender = 'male' | 'female' | 'non-binary';
export type Position = 'handler' | 'cutter' | 'hybrid';
export type SkillLevel = 1 | 2 | 3;

export interface Player {
  id: string;
  name: string;
  gender: Gender;
  position: Position;
  skillLevel: SkillLevel;
}

export interface Team {
  id: string;
  name: string;
  players: Player[];
  totalSkill: number;
}

// Hat Cup gender format options
export type GenderFormat =
  | '4-3' // 4 male-matching, 3 female-matching (or vice versa)
  | '5-2' // 5 male-matching, 2 female-matching (or vice versa)
  | '3-3' // 3 male-matching, 3 female-matching (6v6)
  | 'open'; // No gender requirements

export interface TeamSettings {
  numberOfTeams: number;
  genderFormat: GenderFormat;
  balanceBySkill: boolean;
  balanceByPosition: boolean;
}
