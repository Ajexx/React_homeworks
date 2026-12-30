import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { PetView } from './PetView.tsx';
import { applyAction, initialPet, removeEntry } from './pet.ts';
import type { Action, Entry } from './pet.ts';

function App() 
{
  const [name, setName] = useState('');
  const [pet, setPet] = useState(initialPet);
  const [entries, setEntries] = useState<Entry[]>([]);
  const nextId = useRef(1);

  function handleAddNote(note: string, action: Action, important: boolean)
  {
    const entry: Entry = { id: nextId.current, note, action, important};
    nextId.current += 1;
    setEntries(previous => [...previous, entry]);
  }

  function handleEditNote(id: number, note: string)
  {
    setEntries(previous => previous.map(entry => entry.id === id ? {...entry, note} : entry));
  }

  function handleAction(action: Action)
  {
    setPet(previous => applyAction(previous, action));

    const entry: Entry = { id: nextId.current, action};
    nextId.current += 1;
    setEntries(previous => [...previous, entry]);
  }

  function reset() 
  {
    setPet(initialPet);
    setEntries([]);
    nextId.current = 1;
  }

  return <PetView name={name} pet={pet} entries={entries} onName={setName}
    onAction={handleAction} onRemove={id => setEntries(previous => removeEntry(previous, id))}
    onReset={reset} onAddNote={handleAddNote} onEditNote={handleEditNote}/>;
}

createRoot(document.getElementById('root')!).render(<App />);
