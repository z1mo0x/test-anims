export interface IIngredient {
    id: string;
    name: string;
    category: string;
    unit: string;
    pricePerUnit: number | null;
    description: string | null;
    createdAt?: string | Date;
    updatedAt?: string | Date;
}