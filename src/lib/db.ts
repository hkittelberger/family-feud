import { init } from "@instantdb/react";

// export const db = init({
//   appId: "42ec3864-a70e-482b-9fae-fbce94d18936",
// });

// const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID;
// if (!APP_ID) {
//   throw new Error(
//     "NEXT_PUBLIC_INSTANT_APP_ID environment variable is not defined",
//   );
// }

export const db = init({
  appId: "f9533253-2b8e-4a64-bed0-c48605f34432",
});

export const room = db.room("default_room");

export const SINGLETON_ID = "00000000-0000-0000-0000-000000000000";

export const EVENTS = {
  TOGGLE_THEME_SONG: "toggle_theme_song",
  PLAY_CORRECT_ANSWER_SOUND: "play_correct_answer_sound",
  PLAY_INCORRECT_ANSWER_SOUND: "play_incorrect_answer_sound",
  SHOW_STRIKES: "show_strikes",
  SHOW_MAX_STRIKES: "show_max_strikes",
};

// Initialize the game state if it doesn't exist
export const initializeGameState = async () => {
  const { data } = await db.queryOnce({
    gameState: {
      $: {
        where: {
          id: SINGLETON_ID,
        },
      },
    },
  });

  if (data.gameState.length === 0) {
    await db.transact([
      db.tx.gameState[SINGLETON_ID].update({
        id: SINGLETON_ID,
        currentQuestionId: null,
        revealedAnswers: [],
        awardedToPendingPointsAnswers: [],
        pendingScore: 0,
        teamAScore: 0,
        teamBScore: 0,
        strikeCount: 0,
      }),
    ]);
  }
};

// Auto-initialize the game state when the module loads
initializeGameState().catch(console.error);

// Helper function to get game state with fallback
export const getGameStateOrDefault = (gameState: any) => {
  if (!gameState || gameState.length === 0) {
    return {
      currentQuestionId: null,
      revealedAnswers: [],
      awardedToPendingPointsAnswers: [],
      pendingScore: 0,
      teamAScore: 0,
      teamBScore: 0,
      strikeCount: 0,
    };
  }
  return gameState[0];
};
