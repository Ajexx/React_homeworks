import type { ReactNode } from "react";
 
type ShelfProps =
{
  title: string;
  isEmpty: boolean;
  children: ReactNode;
};

function Shelf({ title, isEmpty, children }: ShelfProps) 
{
  return (
    <section className="shelf-section">
      <h3 className="shelf-section-h3">{title}</h3>
      {isEmpty ? <p>Нет доступных товаров</p> : <div className="shelf">{children}</div>}
    </section>
  );
}

export default Shelf;