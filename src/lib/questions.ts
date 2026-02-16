export const QUESTIONS = [
  {
    id: "skill",
    question: "Name something you did on the snow day",
    answers: [
      {
        answer: "Sledding",
        points: 18,
      },
      {
        answer: "Slept",
        points: 10,
      },
      {
        answer: "Schoolwork",
        points: 8,
      },
      {
        answer: "Chilled inside",
        points: 7,
      },
      {
        answer: "Ate Food",
        points: 6,
      },
    ],
  },

  {
    id: "easy_a",
    question: "Name a major you could beat in a fight",
    answers: [
      {
        answer: "CS",
        points: 12,
      },
      {
        answer: "Psych",
        points: 6,
      },
      {
        answer: "Econ",
        points: 6,
      },
      {
        answer: "Art",
        points: 6,
      },
      {
        answer: "English",
        points: 6,
      },
      {
        answer: "Bio",
        points: 5,
      },
    ],
  },

  {
    id: "lie",
    question: "Name a professor you want to see outside of class",
    answers: [
      {
        answer: "Milod Kazerounian",
        points: 17,
      },
      {
        answer: "Megan Monroe",
        points: 8,
      },
      {
        answer: "Ming Chow",
        points: 8,
      },
      {
        answer: "Richard Townsend",
        points: 7,
      },
      {
        answer: "Elyse Cornwall",
        points: 7,
      },
      {
        answer: "Shark Meldon",
        points: 7,
      },
    ],
  },

  {
    id: "building_hate",
    question: "Name an overrated place in Davis Square",
    answers: [
      {
        answer: "Diesel Cafe",
        points: 8,
      },
      {
        answer: "Chipotle",
        points: 6,
      },
      {
        answer: "Gong Cha",
        points: 5,
      },
      {
        answer: "JP Licks",
        points: 4,
      },
      {
        answer: "Boston Burger Company (BBC)",
        points: 4,
      },
    ],
  },

  {
    id: "roommate",
    question: "Name a CS class that should be deleted",
    answers: [
      {
        answer: "CS40",
        points: 10,
      },
      {
        answer: "CS10",
        points: 10,
      },
      {
        answer: "CS105",
        points: 8,
      },
      {
        answer: "CS170",
        points: 8,
      },
      {
        answer: "CS20",
        points: 7,
      },
      {
        answer: "CS160",
        points: 4,
      },
    ],
  },
];

export const getCurrentQuestion = (questionId: string | null) => {
  if (questionId === null) return null;

  return QUESTIONS.find((q) => q.id === questionId)!;
};
