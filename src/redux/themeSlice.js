
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isPremium: false,
  isDark: false,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,

  reducers: {
    activatePremium: (state) => {
      state.isPremium = true;
      state.isDark = true;
    },

    toggleTheme: (state) => {
      if (state.isPremium) {
        state.isDark = !state.isDark;
      }
    },
  },
});

export const {
  activatePremium,
  toggleTheme,
} = themeSlice.actions;

export default themeSlice.reducer;
