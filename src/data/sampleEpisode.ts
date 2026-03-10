import { EpisodeStats } from "./types";

// Sample data — replace each week with real stats
export const sampleEpisode: EpisodeStats = {
  episode: 117,
  campaign: 3,
  title: "The Flickering Flame",
  airDate: "2026-03-05",

  nat20s: 4,
  nat1s: 2,
  successfulChecks: 18,
  failedChecks: 9,
  characterDeaths: 0,

  skillChecks: {
    athletics: 2,
    acrobatics: 1,
    perception: 7,
    investigation: 3,
    stealth: 4,
    persuasion: 3,
    deception: 2,
    intimidation: 1,
    nature: 0,
    arcana: 2,
    insight: 4,
    survival: 0,
    medicine: 1,
    history: 1,
    religion: 0,
    performance: 0,
    animalHandling: 0,
  },

  combatRounds: 12,
  spellsCast: 15,
  criticalHits: 3,
  healingSpells: 4,
};
