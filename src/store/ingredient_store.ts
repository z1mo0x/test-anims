import { IIngredient } from "@/types/ingredient";
import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchIngredients } from "./actions/fetchIngredients";
import { addIngredients } from "./actions/addIngredient";
import { removeIngredients } from "./actions/removeIngredient";

export interface IngredientState {
    ingredients: IIngredient[];
    isLoading: boolean;
    error: string | null;
}

const initialState: IngredientState = {
    ingredients: [],
    isLoading: false,
    error: null,
};

function parseIngredient(raw: IIngredient): IIngredient {
    return {
        ...raw,
        createdAt: raw.createdAt ? new Date(raw.createdAt) : undefined,
        updatedAt: raw.updatedAt ? new Date(raw.updatedAt) : undefined,
    };
}

export const ingredientsSlice = createSlice({
    name: "ingredients",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchIngredients.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchIngredients.fulfilled, (state, action: PayloadAction<IIngredient[]>) => {
                state.isLoading = false;
                state.ingredients = action.payload.map(parseIngredient);
            })
            .addCase(fetchIngredients.rejected, (state, action) => {
                state.isLoading = false;
                action.payload ?? action.error.message ?? "Unknown error";
            })

            .addCase(addIngredients.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addIngredients.fulfilled, (state, action: PayloadAction<IIngredient>) => {
                state.isLoading = false;
                state.ingredients.push(action.payload);
            })
            .addCase(addIngredients.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload ?? action.error.message ?? "Unknown error";
            })

            .addCase(removeIngredients.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(removeIngredients.fulfilled, (state, action) => {
                state.isLoading = false;
                state.ingredients = state.ingredients.filter(
                    (ingredient) => ingredient.id !== action.payload.id
                );
            })
            .addCase(removeIngredients.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload ?? action.error.message ?? "Unknown error";
            })
    }

});


export const ingredientsStore = () => {
    return configureStore({
        reducer: ingredientsSlice.reducer,
    })
}