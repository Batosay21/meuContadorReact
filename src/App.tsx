
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Counter from './components/Counter';
import ListaUsuarios from './components/ListaUsuarios';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              Meu App
            </Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/usuarios" className="nav-link">
                  Usuários
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Counter />} />
            <Route path="/usuarios" element={<ListaUsuarios />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;