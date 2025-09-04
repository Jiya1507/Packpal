import { createSlice } from '@reduxjs/toolkit';

const appSlice = createSlice({
  name: 'app',
  initialState: {
    userModal: false,
    user: {
      image: '/default_user.jpg', // Default user image
    },
  },
  reducers: {
    setUserModalOpen: (state, action) => {
      state.userModal = action.payload;
    },
  },
});

export const { setUserModalOpen } = appSlice.actions;
export default appSlice.reducer;