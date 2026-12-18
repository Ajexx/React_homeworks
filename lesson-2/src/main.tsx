import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { PetView } from './PetView.tsx';
import { applyAction, initialPet, removeEntry } from './pet.ts';
import type { Action, Entry } from './pet.ts';

// Шаг 4. Добавьте запись в журнал с уникальным id.
function App() 
{
  const [name, setName] = useState('');
  const [pet, setPet] = useState(initialPet);
  const [entries, setEntries] = useState<Entry[]>([]);
  const nextId = useRef(1);

  function handleAction(action: Action)
  {
    setPet(previous => applyAction(previous, action));

    const entry: Entry = { id: nextId.current, action};
    nextId.current += 1;
    setEntries(previous => [...previous, entry]);
  }

// Шаг 5. Сбросьте показатели и журнал. Сохраните имя.
  function reset() 
  {
    setPet(initialPet);
    setEntries([]);
    nextId.current = 1;
  }

  return <PetView name={name} pet={pet} entries={entries} onName={setName}
    onAction={handleAction} onRemove={id => setEntries(previous => removeEntry(previous, id))}
    onReset={reset} />;
}

createRoot(document.getElementById('root')!).render(<App />);
