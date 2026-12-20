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
    return (
    <ul>
        {products.map((task:Product) =>
        (
            <ProductItem product={task} toggleProduct={toggleProduct} deleteProduct={deleteProduct}></ProductItem>
        ))}
    </ul>
    )
}
export default ProductList;