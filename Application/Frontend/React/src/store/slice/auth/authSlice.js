import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  page: "login",
  error: null,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
  },
});


export const { setPage } = authSlice.actions
export default authSlice.reducer