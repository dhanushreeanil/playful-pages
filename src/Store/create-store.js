import { configureStore } from "@reduxjs/toolkit"
import storyReducer from "../Slices/storySlice"

const createStore = () =>{
    return configureStore({
        reducer:{
            story : storyReducer
        }
    })
}

export default createStore;