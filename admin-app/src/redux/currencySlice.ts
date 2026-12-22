import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const currencySlice = createSlice({
  name: 'currency',
  initialState: { symbol: '₹' },
  reducers: {
    setCurrencySymbol: (state, action: PayloadAction<string>) => {
      if (action.payload.trim()) state.symbol = action.payload.trim();
    },
  },
});

export const { setCurrencySymbol } = currencySlice.actions;
export default currencySlice.reducer;
