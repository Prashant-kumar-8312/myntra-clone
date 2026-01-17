 import { configureStore, createSlice } from "@reduxjs/toolkit";
 import itemSlice from "./itemsSlice";
    import fetchStatusSlice from"./fetchStatusSlice";
   import bagSlice from "./bagSlice";
 
 
 

 const  myntrastore = configureStore({
    reducer:{
        items:itemSlice.reducer,
        fetchStatus:fetchStatusSlice.reducer,
        bagItems:bagSlice.reducer,
    }
 })

 export default myntrastore;