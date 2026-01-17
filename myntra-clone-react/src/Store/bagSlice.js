import { createSlice } from "@reduxjs/toolkit";

const bagSlice = createSlice({
    name:"bagItems",
    initialState:[],
    reducers:{
        addItems:(state , action) => {
            // console.log("Inside bag slice" , action.payload);
            
           state.push(action.payload);

        },

        removeFromBag:(state , action) => {
            // console.log("Inside remove from bag slice" , action.payload);
            return state.filter(itemId => itemId !== action.payload);
        }

    }
 });

 export const bagItemsAction=bagSlice.actions;
    export default bagSlice;