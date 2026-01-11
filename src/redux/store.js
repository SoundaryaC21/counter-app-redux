import { configureStore } from "@reduxjs/toolkit";
import xyz from "./counterSlice";


 export const counterStore = configureStore({
    reducer: {
        counter: xyz
    }
})