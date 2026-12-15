import type { ReactNode } from "react";
 
function Shelf({ children }: { children: ReactNode }) 
{
  return <section className="shelf">{children}</section>;
}

export default Shelf;