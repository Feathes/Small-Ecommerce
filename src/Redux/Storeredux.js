import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './slice'
import productreducer from "./Productslice"

export const store = configureStore({
    reducer: {
        cart: cartReducer,
        products: productreducer
    },
})