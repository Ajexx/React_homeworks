import './App.css';
import ProductCard from '@/components/ui/ProductCard/ProductCard';
import Shelf from '@/components/ui/ProductCard/Shelf';
import wirelessImg from '@/assets/wireless-headphones.jpg';
import wiredImg from '@/assets/wired-headphones.jpg';
import noiseImg from '@/assets/noise-cancelling.jpg';
import micImg from '@/assets/headset-mic.jpg';
import sportImg from '@/assets/sport-headphones.jpg';

function App() 
{
  const products = 
  [
    { id: 1, name: "Беспроводные наушники", price: 74.8, stock: 10, image: wirelessImg },
    { id: 2, name: "Проводные наушники", price: 34.8, stock: 5, image: wiredImg },
    { id: 3, name: "Наушники с шумоподавлением", price: 48.8, stock: 0, image: noiseImg },
    { id: 4, name: "Наушники с микрофоном", price: 24.8, stock: 0, image: micImg },
    { id: 5, name: "Наушники для спорта", price: 54.8, stock: 0, image: sportImg },
  ];

  const availableProducts = products.filter((product) => product.stock > 0);
  const unavailableProducts = products.filter((product) => product.stock === 0);
  return (
  <>    
    <h2>В наличии</h2>
    <Shelf>
    {availableProducts.map((product) => 
    (
        <ProductCard
          id={product.id}
          name={product.name}
          price={product.price}
          stock={product.stock}
          image={product.image}
          formatPrice={new Intl.NumberFormat("az-AZ", { style: "currency", currency: "AZN" })}
        />
    ))}
    </Shelf>
    <h2>Нет в наличии</h2>
    <Shelf>
      {unavailableProducts.map((product) => 
      (
        <ProductCard
          id={product.id}
          name={product.name}
          price={product.price}
          stock={product.stock}
          image={product.image}
          formatPrice={new Intl.NumberFormat("az-AZ", { style: "currency", currency: "AZN" })}
      />
    ))}
    </Shelf>
  </>
  )
}
export default App;