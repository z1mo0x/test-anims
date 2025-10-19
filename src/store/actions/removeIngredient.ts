import { deleteIngredient } from "@/actions/ingredient";
import { IIngredient } from "@/types/ingredient";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const removeIngredients = createAsyncThunk<
    IIngredient,
    string,
    { rejectValue: string }
>("ingredients/remove", async (id, thunkApi) => {
    try {
        const result = await deleteIngredient(id);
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
