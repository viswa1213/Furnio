import { configureStore } from "@reduxjs/toolkit";

import wishListReducer from "./features/wishListSlice";
import cartReducer from "./features/cartSlice";

export const store = configureStore({
    reducer: {
        wishList : wishListReducer,
        cart : cartReducer
    }
});