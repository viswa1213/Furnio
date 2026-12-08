import { configureStore } from "@reduxjs/toolkit";

import wishListReducer from "./features/wishListSlice";
import cartReducer from "./features/cartSlice";
import authReducer from "./features/auth";
export const store = configureStore({
    reducer: {
        wishList : wishListReducer,
        cart : cartReducer,
        auth: authReducer,
    }
});