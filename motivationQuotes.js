const EXERCISE_QUOTES = {
  "Push-ups": {
    text: "Every rep is progress. Keep pushing until you feel stronger.",
    author: "Fitness Coach",
  },
  Squats: {
    text: "Strong legs build a strong foundation. Keep your form sharp.",
    author: "Strength Coach",
  },
  Plank: {
    text: "Hold steady. Core strength is earned one second at a time.",
    author: "Mindful Trainer",
  },
  default: {
    text: "The only bad workout is the one that didn't happen.",
    author: "Unknown",
  },
};

export const getMotivationQuote = (exerciseName) => {
  if (!exerciseName) {
    return EXERCISE_QUOTES.default;
  }

  if (EXERCISE_QUOTES[exerciseName]) {
    return EXERCISE_QUOTES[exerciseName];
  }

  const normalized = exerciseName.toLowerCase();
  if (normalized.includes("push")) {
    return EXERCISE_QUOTES["Push-ups"];
  }
  if (normalized.includes("squat")) {
    return EXERCISE_QUOTES.Squats;
  }
  if (normalized.includes("plank")) {
    return EXERCISE_QUOTES.Plank;
  }

  return EXERCISE_QUOTES.default;
};
