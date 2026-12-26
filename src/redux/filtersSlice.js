import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
    name: "filters",
    initialState: { filters: "" },
    reducers: {
        addQuery: (state, action) => {
            state.filters = action.payload
        }
    }
})
export const { addQuery } = filtersSlice.actions
export const filtersReducer = filtersSlice.reducer