import type {Product} from "../../utils/types/index"

function ProductItem({product, toggleProduct, deleteProduct}: 
    {
        product:Product,
        toggleProduct:(id:string) => void;
        deleteProduct:(id:string) => void;
    })
{
    return(
        <li className={product.completed ? "product product--completed" : "product"}>
            <label className="product__label">
                <input type="checkbox" checked={product.completed} onChange={()=> toggleProduct(product.id)}></input>
            <span>{product.title}</span>
            </label>

            <button className="product__delete" type="button" aria-label={`Удалить товар: ${product.title}`} onClick={()=> deleteProduct(product.id)}>
                Удалить
            </button>
        </li>
    )
}
export default ProductItem;
