import { useState } from 'react';
import './App.css';
import Header from "./components/Header";
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import type {Product} from "./utils/types";
function App() 
{
  const [products,setProducts] = useState<Product[]>(
  [
    {id:"1", title: "Apple", completed: false},
    {id:"2", title: "Banana", completed: false}
  ]);
  function toggleProduct(id:string)
  {
    setProducts(products.map(p => p.id === id ? {...p, completed: !p.completed} : p))
  } 
  function deleteProduct(id:string)
  {
    setProducts(products.filter(p => p.id !== id))
  }
  function addProduct(title:string)
  {
    const newProduct = 
    {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };
    setProducts((currentProducts) => [...currentProducts, newProduct]);
  }
  return (
    <main>
    <Header />
    <ProductForm addProduct={addProduct}/>
    <ProductList products={products} toggleProduct={toggleProduct} deleteProduct={deleteProduct}/>
    </main>
  )
}
export default App
