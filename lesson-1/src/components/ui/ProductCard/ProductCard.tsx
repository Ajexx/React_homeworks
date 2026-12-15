import "./ProductCard.css";

type ProductProps = 
{
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string;
  formatPrice: Intl.NumberFormat;
};

export default function ProductCard({name, price, stock, image, formatPrice}: ProductProps) 
{
  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={image}
        alt={name}
      />
      <div className="product-card__body">
        <h3 className="product-card__title">{name}</h3>
        <p className="product-card__price">{formatPrice.format(price)}</p>
        <button disabled={stock === 0}
          className="product-card__button"
          type="button"
          >
          {stock > 0 ? "В корзину" : "Нет в наличии"}
        </button>
      </div>
    </article>
  );
}