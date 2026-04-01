import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// 🔁 Force fresh fetch every time
export const fetchAccessories = createAsyncThunk("accessories/fetch", async () => {
  const res = await fetch(`Data/Accessories.json?ts=${Date.now()}`); // timestamp added to break cache
  return await res.json();
});

const accessoriesSlice = createSlice({
  name: "accessories",
  initialState: {
    items: [],
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccessories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAccessories.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      });
  },
});

export default accessoriesSlice.reducer;
