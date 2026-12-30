import {createSlice} from '@reduxjs/toolkit'


const initialState = {
    wishListItems: []
}

const wishList = createSlice({
    name: "wishList",
    initialState,
    reducers:{
        addInWishList: (state,action) => {
            const product = action.payload;
            const isAlreadyInWishList = state.wishListItems.find((item) => Number(item.productId) == Number(product.productId))
            if(!isAlreadyInWishList){
                state.wishListItems.push(product);
            }
        },

        removeInWishList: (state,action) => {
            const productId = action.payload;
            state.wishListItems = state.wishListItems.filter((i) => i.productId != productId)
        }
    }
})

export const {
    addInWishList,
    removeInWishList
} = wishList.actions;

export const isInWishList = (state,productId) => {
        return state.wishListItems.some((item) => {
            return String(item.productId) === String(productId)
        })
}

export default wishList.reducer;