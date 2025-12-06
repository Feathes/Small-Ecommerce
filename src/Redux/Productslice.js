import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("products", async() => {
    const resp = await fetch('https://dummyjson.com/products')
    const jsonresp = await resp.json()
    return jsonresp.products
})

const initialState = {
    items: [],
    status: undefined,
    error: null
}


const productslice = createSlice({
    name: "productslice",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = "succedded",
                state.items = action.payload
        })
    }
})

export default productslice.reducer