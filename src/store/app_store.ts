import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { ingredientsSlice } from "./ingredient_store";
import { authSlice } from "./auth_store";

const rootReducer = combineReducers({
    ingredients: ingredientsSlice.reducer,
    auth: authSlice.reducer,
})

export const appStore = () => {
    return configureStore({
        reducer: rootReducer,
    })
}


export type AppStore = ReturnType<typeof appStore>
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore['dispatch'];