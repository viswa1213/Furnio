import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    cartItems : []
}

const cartSlice = createSlice({
    name : "cart",
    initialState,
    reducers : {
        addToCart : (state,action) => {
            const product = action.payload;
            const existingItem = state.cartItems.find((item) => Number(item.productId) === Number(product.productId))
            if(existingItem){
                existingItem.productQuantity += product.productQuantity;
            }
            else{
                state.cartItems.push(product)
            }
        },
        deleteAtCart : (state,action) => {
            const productId = action.payload;
            state.cartItems = state.cartItems.filter((i) => i.productId != productId)
        },
        decreaseQuantityAtCart : (state,action) => {
            const productId = action.payload;
            const item = state.cartItems.find((item) => Number(item.productId) == Number(productId))
            if(item){
                item.productQuantity = Math.max(1,item.productQuantity - 1);
            }
        },
        increaseQuantityAtCart : (state,action) => {
            const productId = action.payload;
            const item = state.cartItems.find((item) => Number(item.productId) == Number(productId))
            if(item){
                item.productQuantity += 1;
            }
        },
        clearCart : (state,action) =>{
            state.cartItems = []
        }
        
    }
})


export const totalAmount = (state) => {
    return state.cartItems.reduce((total, item) => {
        return total + (item.productAmount * item.productQuantity);
    }, 0);
};

export const {
    addToCart,
    deleteAtCart,
    decreaseQuantityAtCart,
    increaseQuantityAtCart,
    clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;