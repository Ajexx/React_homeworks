export type Pet = 
{ 
  fullness: number;
  energy: number;
  mood: number 
};
export type Action = 'feed' | 'play' | 'sleep';

export type Entry = 
{ 
  id: number;
  action: Action 
};

export const initialPet: Pet = 
{ 
  fullness: 50,
  energy: 50,
  mood: 50 
};

// Шаги 2–3. Верните новый объект и ограничьте каждое число диапазоном 0–100.
const clamp = (value:number) =>   Math.min(100, Math.max(0, value));
export function applyAction(pet: Pet, action: Action): Pet 
{
  switch(action)
  {
    case 'feed':
      return{
        ...pet,
        fullness: clamp(pet.fullness + 20)
      }
    case 'play':
      return{
        ...pet,
        fullness: clamp(pet.fullness - 5),
        energy: clamp(pet.energy - 10),
        mood: clamp(pet.mood + 15)
      }
    case 'sleep':
      return{
        ...pet,
        fullness: clamp(pet.fullness - 10),
        energy: clamp(pet.energy + 25)
      }
  }
}

// Шаг 4. Оставьте все записи, кроме записи с переданным id.
export function removeEntry(entries: Entry[], id: number): Entry[] 
{
  return entries.filter(e => e.id !== id);
}
