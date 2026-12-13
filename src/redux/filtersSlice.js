import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
    name: "filters",
    initialState: { query: "" },
    reducers: {
        addQuery: (state, action) => {
            state.query = action.payload
        }
    }
})
export const { addQuery } = filtersSlice.actions
export const filtersReducer = filtersSlice.reducer