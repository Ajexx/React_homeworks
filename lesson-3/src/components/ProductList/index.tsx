import type {Product} from "../../utils/types/index"
import ProductItem from "../ProductItem";

function ProductList(
{
    products,
    toggleProduct,
    deleteProduct}:

    {products:Product[];
     toggleProduct: (id: string) => void
     deleteProduct: (id: string) => void;})
{
    if (products.length === 0)
    {
        return <p>Список пока пуст. Добавьте первый товар!</p>;
    }
    
    return (
    <ul>
        {products.map((task:Product) =>
        (
            <ProductItem key={task.id} product={task} toggleProduct={toggleProduct} deleteProduct={deleteProduct}></ProductItem>
        ))}
    </ul>
    )
}
export default ProductList;
