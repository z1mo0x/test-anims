"use client"

import { CATEGORY_OPTIONS, UNIT_OPTIONS } from "@/constants/select-option"
import { removeIngredients } from "@/store/actions/removeIngredient"
import { AppDispatch, RootState } from "@/store/app_store"
import { Button, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react"
import { useDispatch, useSelector } from "react-redux"

type Props = {}

export default function IngredientsTable({ }: Props) {

    const { ingredients, isLoading } = useSelector((state: RootState) => state.ingredients)
    const isAuth = useSelector((state: RootState) => state.auth.isAuth)
    const dispatch: AppDispatch = useDispatch()



    const handleDelete = async (id: string) => {
        await dispatch(removeIngredients(id))
    }

    function getCategoryLabel(value: string) {
        const option = CATEGORY_OPTIONS.find((opt) => opt.value === value)
        return option ? option.label : value
    }
    function getUnitLabel(value: string) {
        const option = UNIT_OPTIONS.find((opt) => opt.value === value)
        return option ? option.label : value
    }

    if (!isAuth) {
        return <p>не авторизован</p>
    }

    return !isLoading && isAuth ? (
        <Table aria-label="Список ингредиентов"
            classNames={{
                wrapper: 'mt-4',
                table: "w-full",
                th: "text-black",
                td: "text-black"
            }}>
            <TableHeader>
                <TableColumn>Название</TableColumn>
                <TableColumn>Категория</TableColumn>
                <TableColumn>Ед.Изм.</TableColumn>
                <TableColumn>Цена за единицу</TableColumn>
                <TableColumn>Описание</TableColumn>
                <TableColumn>Действия</TableColumn>
            </TableHeader>
            <TableBody>
                {
                    ingredients.map((ingredient) =>
                        <TableRow key={ingredient.id}>
                            <TableCell>{ingredient.name}</TableCell>
                            <TableCell>{getCategoryLabel(ingredient.category)}</TableCell>
                            <TableCell>{getUnitLabel(ingredient.unit)}</TableCell>
                            <TableCell>
                                {
                                    ingredient.pricePerUnit !== null
                                        ?
                                        `${ingredient.pricePerUnit} руб.`
                                        :
                                        "-"
                                }
                            </TableCell>
                            <TableCell>{ingredient.description || '-'}</TableCell>
                            <TableCell>
                                <Button color="danger" size="sm" onPress={() => handleDelete(ingredient.id)}>Удалить</Button>
                            </TableCell>
                        </TableRow>
                    )
                }
            </TableBody>

        </Table>
    )
        :
        <p>Загрузка...</p>
}