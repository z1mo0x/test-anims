'use client'

import { CATEGORY_OPTIONS, UNIT_OPTIONS } from "@/constants/select-option";
import { addIngredients } from "@/store/actions/addIngredient";
import { AppDispatch, RootState } from "@/store/app_store";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Button, Select, SelectItem, useSelect } from "@heroui/react";
import { useState, useTransition } from "react";
import { useDispatch, useSelector } from "react-redux";

const initialState = {
    name: "",
    category: "",
    unit: "",
    pricePerUnit: null as number | null,
    description: ""
}

const IngredintsForm = () => {

    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        unit: "",
        pricePerUnit: null as number | null,
        description: ""
    })

    const dispatch = useDispatch<AppDispatch>()
    const storeError = useSelector((state: RootState) => state.ingredients.error);

    const [isPending, startTransition] = useTransition();

    const handleSubmit = async (formData: FormData) => {
        console.log("Заполненные данные:", formData);

        startTransition(async () => {
            await dispatch(addIngredients(formData));

            if (storeError) {
                setError(storeError);
                alert("Ошибка при создании!");
            }
            else {
                setError(null);
                setFormData(initialState)
                alert("Добавлен ингредиент:" + formData.get("name"));
            }
        })
    }

    return (
        <Form className="w-[400px] mx-auto" action={handleSubmit}>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <Input
                aria-label="name"
                isRequired
                name="name"
                placeholder="Введите название ингредиента"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                validate={(value) => {
                    if (!value) return 'Название обязательно';
                    return null;
                }}
            />

            <div className="flex gap-2 w-full">
                <div className="w-1/3">
                    <Select
                        aria-label="unit"
                        name="category"
                        placeholder="Категория"
                        classNames={{
                            trigger: "bg-default-100 w-full",
                            value: "truncate",
                            selectorIcon: "text-black"
                        }}
                        selectedKeys={formData.category ? [formData.category] : []}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                        {CATEGORY_OPTIONS.map((option) => (
                            <SelectItem key={option.value} className="text-black">{option.label}</SelectItem>
                        ))}
                    </Select>
                </div>
                <div className="w-1/3">
                    <Select
                        aria-label="unit"
                        name="unit"
                        placeholder="Ед.изм."
                        classNames={{
                            trigger: "bg-default-100 w-full",
                            value: "truncate",
                            selectorIcon: "text-black"
                        }}
                        selectedKeys={formData.unit ? [formData.unit] : []}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    >
                        {UNIT_OPTIONS.map((option) => (
                            <SelectItem key={option.value} className="text-black">{option.label}</SelectItem>
                        ))}
                    </Select>
                </div>
                <div className="w-1/3">
                    <Input
                        aria-label="pricePerUnit"
                        name="pricePerUnit"
                        placeholder="Введите цену"
                        type="text"
                        value={
                            formData.pricePerUnit !== null ?
                                formData.pricePerUnit.toString() :
                                ""}
                        onChange={(e) => {
                            const value = e.target.value ? parseFloat(e.target.value) : null;
                            setFormData({ ...formData, pricePerUnit: value, })
                        }
                        }
                    />
                </div>
            </div>
            <Input
                aria-label="description"
                name="description"
                placeholder="Введите описание ингредиента(не обязательно)"
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            <Button color="primary" isLoading={isPending} className="mx-auto mt-5" type="submit">Добавить ингредиент</Button>
        </Form>
    );
}

export default IngredintsForm;