import { useState, type SubmitEvent } from "react";

function ProductForm({addProduct}: {addProduct: (title:string) => void})
{
    const [title, setTitle] = useState("");

    function handleSubmit(event:SubmitEvent<HTMLFormElement>)
    {
        event.preventDefault();

        const trimmedTitle = title.trim();

        if(trimmedTitle === "")
        {
            return;
        }
        addProduct(title);
        setTitle("");
    }

    return(
        <form onSubmit={handleSubmit}>
            <input 
            className="add__product__input"
            value={title} 
            onChange={(event)=> setTitle(event.target.value)}
            placeholder="Введите название товара: " 
            aria-label={`Название товара`}/>

            <button className="add__button" type="submit">Добавить</button>
        </form>
    )
}
export default ProductForm;
