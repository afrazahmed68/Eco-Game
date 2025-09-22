export function calculateScore(resources: any) {
  const { energy, water, pollution } = resources;

  // Example scoring system:
  let score = 0;

  score += energy; // more energy = good
  score += water;  // more water = good
  score -= pollution; // less pollution = better

  return score;
}

export function getEnding(score: number) {
  if (score >= 200) {
    return "🌍 Excellent! Your city is thriving sustainably.";
  } else if (score >= 100) {
    return "🌱 Good job! Your city is stable, but could improve.";
  } else {
    return "⚠️ Your city is struggling. Pollution and poor resources hurt development.";
  }
}
   