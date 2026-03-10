export interface EpisodeStats {
  episode: number;
  campaign: number;
  title: string;
  airDate: string;

  // Core dice events
  nat20s: number;
  nat1s: number;

  // Outcomes
  successfulChecks: number;
  failedChecks: number;
  characterDeaths: number;

  // Skill checks by type
  skillChecks: {
    athletics: number;
    acrobatics: number;
    perception: number;
    investigation: number;
    stealth: number;
    persuasion: number;
    deception: number;
    intimidation: number;
    nature: number;
    arcana: number;
    insight: number;
    survival: number;
    medicine: number;
    history: number;
    religion: number;
    performance: number;
    animalHandling: number;
  };

  // Combat
  combatRounds: number;
  spellsCast: number;
  criticalHits: number;
  healingSpells: number;
}

export interface ExerciseMapping {
  stat: string;
  statLabel: string;
  count: number;
  exercise: string;
  repsPerOccurrence: number;
  totalReps: number;
  icon: string; // emoji or reference
  color: string;
}

// Maps stats to exercises
export function buildExerciseList(stats: EpisodeStats): ExerciseMapping[] {
  const mappings: ExerciseMapping[] = [
    {
      stat: "nat20s",
      statLabel: "Natural 20s",
      count: stats.nat20s,
      exercise: "Burpees",
      repsPerOccurrence: 3,
      totalReps: stats.nat20s * 3,
      icon: "🎯",
      color: "#FFD700",
    },
    {
      stat: "nat1s",
      statLabel: "Natural 1s",
      count: stats.nat1s,
      exercise: "Push-ups",
      repsPerOccurrence: 5,
      totalReps: stats.nat1s * 5,
      icon: "💀",
      color: "#FF4444",
    },
    {
      stat: "successfulChecks",
      statLabel: "Successful Checks",
      count: stats.successfulChecks,
      exercise: "Jump Squats",
      repsPerOccurrence: 2,
      totalReps: stats.successfulChecks * 2,
      icon: "✅",
      color: "#44FF44",
    },
    {
      stat: "failedChecks",
      statLabel: "Failed Checks",
      count: stats.failedChecks,
      exercise: "Mountain Climbers",
      repsPerOccurrence: 4,
      totalReps: stats.failedChecks * 4,
      icon: "❌",
      color: "#FF6644",
    },
    {
      stat: "characterDeaths",
      statLabel: "Character Deaths",
      count: stats.characterDeaths,
      exercise: "1-Min Plank Hold",
      repsPerOccurrence: 1,
      totalReps: stats.characterDeaths * 1,
      icon: "⚰️",
      color: "#8B0000",
    },
    {
      stat: "athletics",
      statLabel: "Athletics Checks",
      count: stats.skillChecks.athletics,
      exercise: "Deadlifts (bodyweight)",
      repsPerOccurrence: 5,
      totalReps: stats.skillChecks.athletics * 5,
      icon: "💪",
      color: "#FF8C00",
    },
    {
      stat: "perception",
      statLabel: "Perception Checks",
      count: stats.skillChecks.perception,
      exercise: "High Knees",
      repsPerOccurrence: 10,
      totalReps: stats.skillChecks.perception * 10,
      icon: "👁️",
      color: "#00CED1",
    },
    {
      stat: "stealth",
      statLabel: "Stealth Checks",
      count: stats.skillChecks.stealth,
      exercise: "Slow-Mo Lunges",
      repsPerOccurrence: 4,
      totalReps: stats.skillChecks.stealth * 4,
      icon: "🥷",
      color: "#4B0082",
    },
    {
      stat: "persuasion",
      statLabel: "Persuasion Checks",
      count: stats.skillChecks.persuasion,
      exercise: "Jumping Jacks",
      repsPerOccurrence: 10,
      totalReps: stats.skillChecks.persuasion * 10,
      icon: "🗣️",
      color: "#FF69B4",
    },
    {
      stat: "combatRounds",
      statLabel: "Combat Rounds",
      count: stats.combatRounds,
      exercise: "Shadow Boxing (seconds)",
      repsPerOccurrence: 10,
      totalReps: stats.combatRounds * 10,
      icon: "⚔️",
      color: "#DC143C",
    },
    {
      stat: "spellsCast",
      statLabel: "Spells Cast",
      count: stats.spellsCast,
      exercise: "Arm Circles",
      repsPerOccurrence: 5,
      totalReps: stats.spellsCast * 5,
      icon: "✨",
      color: "#9370DB",
    },
    {
      stat: "healingSpells",
      statLabel: "Healing Spells",
      count: stats.healingSpells,
      exercise: "Deep Stretch (seconds)",
      repsPerOccurrence: 15,
      totalReps: stats.healingSpells * 15,
      icon: "💚",
      color: "#32CD32",
    },
  ];

  return mappings.filter((m) => m.count > 0);
}
