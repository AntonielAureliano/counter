import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(Number(localStorage.getItem("carrinho")));

  const saveCar = (item: string) => {
    localStorage.setItem('carrinho', item);
  }

  return (
    <>
      <p>Valor do carrinho R${count}</p>
      <div>
        <button
          onClick={() => {
            setCount(prev => prev + 1);
          }}
        >
           Adicionar ao Carrinho
        </button>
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
      
    </>
  )
}

export default App
