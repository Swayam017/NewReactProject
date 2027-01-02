
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false,
  userId: null,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setCredentials: (state, action) => {
      state.isLoggedIn = true;
      state.userId = action.payload.userId;
      state.token = action.payload.token;
    },

    clearCredentials: (state) => {
      state.isLoggedIn = false;
      state.userId = null;
      state.token = null;
    },
  },
});

export const { setCredentials, clearCredentials } =
  authSlice.actions;

export default authSlice.reducer;
