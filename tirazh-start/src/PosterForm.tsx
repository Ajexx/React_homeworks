import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { categories, covers, type Category, type NewPoster } from './types';
import { Back, Icon } from './Ui';

type Props = 
{ 
  onAdd: (poster: NewPoster) => void 
};

export function PosterForm({ onAdd }: Props) {
  // TODO 6. Добавьте состояние четырёх полей. Замените константу image на состояние.
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<Category>(categories[0]);
  const [image, setImage] = useState<string>(covers[0])

  // TODO 7. Ссылки на два поля, флаг отправки и проверки.
  const [submitted, setSubmitted] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const priceRef = useRef<HTMLInputElement>(null);
  
  const titleBad = title.trim().length < 2;
  const num = Number(price);
  const priceBad = !(num > 0);
  
  function handleSubmit(event: FormEvent<HTMLFormElement>) 
  {
    // TODO 7. Ошибки и фокус или вызов onAdd.
    event.preventDefault();
    setSubmitted(true);
    if(titleBad)
    {
      titleRef.current?.focus();
      return;
    }
    if(priceBad)
    {
      priceRef.current?.focus();
      return;
    }
    onAdd({ title: title.trim(), category, price: num, image});
  }

  return (
    <>
      <Back />
      <div className="split">
        <div className="stage">
          <img src={image} alt="Предпросмотр постера" />
        </div>
        <form noValidate onSubmit={handleSubmit}>
          <h1>Новый постер</h1>
          <label>Название
            <input ref={titleRef} aria-invalid={submitted && titleBad} placeholder="Например, Восход" value={title} onChange={e => setTitle(e.target.value)}/>
            {/* При ошибке покажите <small role="alert">...</small> */}
            {submitted && titleBad && <small role="alert">Минимум 2 символа</small>}

            <input ref={priceRef} aria-invalid={submitted && priceBad} placeholder="Например, 10$" value={price} onChange={e => setPrice(e.target.value)}/>
            {/* При ошибке покажите <small role="alert">...</small> */}
            {submitted && priceBad && <small role="alert">Цена должна быть больше 0</small>}
          </label>
          <div className="fields">
            <label>Категория
              <select value={category} onChange={e => setCategory(e.target.value as Category) }>
                {categories.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Цена, ₼
              <input type="number" step="any" placeholder="35" onChange={e => setPrice(e.target.value)} />
            </label>
          </div>
          <fieldset>
            <legend>Иллюстрация</legend>
            <div className="covers">
              {covers.map((cover, index) => 
              (
                <button key={cover} type="button" 
                  aria-pressed={image === cover}
                  aria-label={'Иллюстрация ' + (index + 1)}
                  onClick={() => setImage(cover)}>
                  <img src={cover} alt="" />
                </button>
              ))}
            </div>
          </fieldset>
          <div className="actions">
            <button className="button" type="submit"><Icon name="plus" />Добавить постер</button>
            <Link to="/">Отмена</Link>
          </div>
        </form>
      </div>
    </>
  );
}
