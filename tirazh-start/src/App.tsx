import { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, data } from 'react-router';
import { Header, Missing } from './Ui';
import { Catalog } from './Catalog';
import { Details } from './Details';
import { PosterForm } from './PosterForm';
import type { Poster, NewPoster, Filter } from './types';

export function App() 
{
  const [posters, setPosters] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Filter>('Все');
  const navigate = useNavigate();

  // TODO 1. Замените заглушку на useEffect с fetch('/posters.json').
  // После ответа или ошибки завершите загрузку. Повтор запускается при изменении attempt.
  useEffect(() => 
    {
      setError(false)
      setLoading(true);
    fetch("/posters.json").then((response) => 
      {
      if (!response) 
      {
        throw new Error("Error");
      }
      return response.json();
  })
  .then((data) => setPosters(data))
  .catch((error) => setError(error))
  .finally(() => setLoading(false));
  }, [attempt]);

  function toggleFavorite(id: number) 
  {
    // TODO 4. Добавьте или удалите id без изменения исходного массива.
    setFavorites(prev => prev.includes(id) ? prev.filter(e=> e !== id) : [...prev, id]);
  }

  function addPoster(data: NewPoster) 
  {
    // TODO 7. Новый id, вставка в начало, сброс обоих фильтров и navigate('/').
    setPosters(prev => 
    {
      const id = Math.max(0, ...prev.map(p => p.id)) + 1;
      return [{...data, id}, ...prev];
    })
    
    setQuery("");
    setCategory("Все");
    navigate("/");
  }

  const shared = { posters, favorites, toggleFavorite };
  const filters = { query, setQuery, category, setCategory };

  if (loading) return <p className="message" role="status">Загружаем постеры…</p>;
  if (error) return 
  (
    <section className="message" role="alert">
      <h2>Не удалось загрузить постеры</h2>
      <button className="button" onClick={() => setAttempt(attempt + 1)}>Повторить</button>
    </section>
  );

  return (
    <>
      <Header count={favorites.length} />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Catalog {...shared} {...filters} onlyFavorites={false} />} />
          <Route path="/favorites" element={<Catalog {...shared} {...filters} onlyFavorites />} />
          <Route path="/poster/:id" element={<Details {...shared} />} />
          <Route path="/new" element={<PosterForm onAdd={addPoster} />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
    </>
  );
}
