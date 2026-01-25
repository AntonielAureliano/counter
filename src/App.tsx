//import { useState } from 'react';
import './App.css';
import { ListCard } from './components/ListCard';

function App() {
  //const [count, setCount] = useState(Number(localStorage.getItem("carrinho")));

  /*const saveCar = (item: string) => {
    localStorage.setItem('carrinho', item);
  }*/

  return (
    <>
      <ListCard />
    </>
  )
}

export default App
