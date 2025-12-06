import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    items: localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : []
}

const AddtoCart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        additem: (state, action) => {
            console.log(action.payload)
            state.items.push(action.payload)
            localStorage.setItem("cart", JSON.stringify(state.items))
        },
        removeitem: ((state, action) => {
            const cartdata = state.items.filter(item => item.id != action.payload.id)
            state.items = cartdata
            localStorage.setItem("cart", JSON.stringify(cartdata))
        }),
        clearItem: ((state) => {
            state.items = []
        })
    }
})

export const { additem, removeitem, clearItem } = AddtoCart.actions
export default AddtoCart.reducer