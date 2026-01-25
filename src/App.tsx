import { useState } from 'react'
import './App.css'
import { Button } from './components/Button';

function App() {
  const [count, setCount] = useState(Number(localStorage.getItem("carrinho")));

  const saveCar = (item: string) => {
    localStorage.setItem('carrinho', item);
  }

  return (
    <>
      <p>Valor do carrinho R${count}</p>
      <div>
        <Button handle={() => setCount((prev) => prev + 1)}>
          Adicionar ao Carrinho
        </Button>

        <button
          onClick={() => {
            setCount(0);
          }}
        >
            Limpar
        </button>
      </div>
      <button
        onClick={() => {
          if(count) {
            saveCar(String(count));
          }
        }}
      >
        Salvar
      </button>
      <ul>
        
      </ul>
    </>
  )
}

export default App
