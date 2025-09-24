import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../Component/productSlice";

export const store = configureStore({
    reducer: {
        products: productReducer,
    },
});
