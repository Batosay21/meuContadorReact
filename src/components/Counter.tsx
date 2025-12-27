import { useState } from 'react';
import './Counter.css';

const Counter = () => {
  const [count, setCount] = useState<number>(0);
  
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };
  
  return (
    <div className="counter-container">
      <h1 className="welcome-title">Bem-vindo ao Contador Interativo!</h1>
      <p className="counter-description">
        Clique no botão abaixo para aumentar o contador.
      </p>
      
      <div className="counter-display">
        <span className="counter-label">Contador:</span>
        <span className="counter-value">{count}</span>
      </div>
      
      <button 
        className="counter-button"
        onClick={increment}
      >
        Clique para aumentar: {count}
      </button>
      
      <div className="counter-info">
        <p>O contador foi incrementado <strong>{count}</strong> vez{count !== 1 ? 'es' : ''}.</p>
        {count >= 10 && <p className="achievement">Parabéns! Você atingiu {count} cliques!</p>}
        {count >= 100 && <p className="achievement"> Duvido fazer o dobro</p>}
      </div>
    </div>
  );
};

export default Counter;