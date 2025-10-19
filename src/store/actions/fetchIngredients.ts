import { getIngredients } from "@/actions/ingredient";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchIngredients = createAsyncThunk(
    "ingredients/get",
    async (_, thunkApi) => {
        const result = await getIngredients()
        if (result.success) {

            const normalizeResult = result.ingredients.map((item) => ({
                ...item,
                createdAt: item.createdAt.toISOString(),
                updatedAt: item.createdAt.toISOString(),
            }))

            return normalizeResult
        }
        else {
            return thunkApi.rejectWithValue(result.error ?? "Unknown error")
        }
    }
)