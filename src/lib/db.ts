import { init } from "@instantdb/react";

// export const db = init({
//   appId: "42ec3864-a70e-482b-9fae-fbce94d18936",
// });

// const APP_ID = import.meta.env.VITE_INSTANT_APP_ID;

// if (!APP_ID) {
//   throw new Error("VITE environment variable is not defined");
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
