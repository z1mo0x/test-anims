import { createIngredient } from "@/actions/ingredient";
import { IIngredient } from "@/types/ingredient";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const addIngredients = createAsyncThunk<
    IIngredient,
    FormData,
    { rejectValue: string }
>("ingredients/create", async (formData, thunkApi) => {
    try {
        const result = await createIngredient(formData);
        if (result.error) {
            return thunkApi.rejectWithValue(result.error);
        }
        if (!result.ingredient) {
            return thunkApi.rejectWithValue("Ingredient not returned");
        }
        return result.ingredient;
    } catch (error: any) {
        return thunkApi.rejectWithValue(error.message || "Unknown error");
    }
});
