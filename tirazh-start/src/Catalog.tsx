import { categories, type Filter, type Poster } from './types';
import { Icon, Back } from './Ui';
import { PosterCard } from './PosterCard';

type Props = 
{
  posters: Poster[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  onlyFavorites: boolean;
  query: string;
  setQuery: (value: string) => void;
  category: Filter;
  setCategory: (value: Filter) => void;
};

const filters: Filter[] = ['Все', ...categories];

export function Catalog(props: Props) 
{
  const { posters, favorites, toggleFavorite, onlyFavorites } = props;
  const { query, setQuery, category, setCategory } = props;

  // TODO 3. Вычислите visible по поиску и категории. В шаге 4 учтите onlyFavorites.
  const search = query.trim().toLowerCase();
  const visible = posters.filter(p => p.title.toLowerCase().includes(search) 
  && (category ==="Все" || p.category === category) && (!onlyFavorites || favorites.includes(p.id)));

  function resetFilters() 
  {
    // TODO 3. Сбросьте запрос и категорию.
    setQuery("");
    setCategory("Все");
  }

  if(onlyFavorites && favorites.length === 0)
  {
    return(
      <section>
        <p>В избранном пока пусто</p>
        <Back />
      </section>
    )
  }

  return (
    <>
      <h1>{onlyFavorites ? 'Избранное' : 'Каталог постеров'}
        <sup aria-live="polite">{visible.length}</sup>
      </h1>
      <div className="tools">
        {/* TODO 3. Подключите кнопки категорий, поле и крестик. */}
        <div className="filters">
          {filters.map(item => 
          (
            <button key={item} aria-pressed={category === item} onClick={()=> setCategory(item)}> {item} </button>
          ))}
        </div>
        <div className="search">
          <Icon name="search" />
          <input aria-label="Поиск по названию" placeholder="Поиск по названию" value={query} onChange={e => setQuery(e.target.value)}/>
          {query && <button aria-label="Очистить поиск" onClick={()=> setQuery("")}><Icon name="clear" /></button>}
        </div>
      </div>
      {visible.length === 0 ? 
      (
        <section>
          <p>Ничего не найдено</p>
          <button onClick={resetFilters}>Сбросить фильтры</button>
        </section>
      ) : (      
        <div className="grid">
          {/* TODO 2. Вместо подсказки верните через map карточки с key, poster, liked, onToggle. */}
          {/* TODO 3–4. Различайте пустое избранное и отсутствие совпадений. */}
          {visible.map(poster => 
          (
              <PosterCard key={poster.id} poster={poster} liked={favorites.includes(poster.id)} onToggle={toggleFavorite} />
          ))}
          <p>Начните с App.tsx. Загружено записей: {posters.length}.</p>
        </div>)}
      
    </>
  );
}
