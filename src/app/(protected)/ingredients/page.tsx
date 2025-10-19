import IngredientsTable from "@/components/UI/Tables/ingredientsTable";
import IngredintsForm from "@/forms/ingredient.form";

const ingredientsPage = () => {



    return (
        <div>
            <IngredintsForm />
            <IngredientsTable />
        </div>
    );
}

export default ingredientsPage;