import { createSlice } from "@reduxjs/toolkit";

interface NumberState {
  list: number[];
}

const initialState: NumberState = {
  list: [],
};

const numberSlice = createSlice({
  name: "numbers",
  initialState,
  reducers: {
    generateRandom: (state) => {
      const newList: number[] = [];
      const length = Math.floor(Math.random() * 5) + 3; 
      for (let i = 0; i < length; i++) {
        newList.push(Math.floor(Math.random() * 20)); 
      }
      state.list = newList;
    },
    resetList: (state) => {
      state.list = [];
    },
  },
});

export const { generateRandom, resetList } = numberSlice.actions;
export default numberSlice.reducer;
