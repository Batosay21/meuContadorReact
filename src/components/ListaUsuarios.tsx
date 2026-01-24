
import { useState, useEffect } from 'react';
import ListarUsuarios from './ListaUsuarios.css';
interface Usuario {
  
  name: string;
 
}

const ListaUsuarios = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error('Erro ao buscar usuários');
        }
        
        const data: Usuario[] = await response.json();
        setUsuarios(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setLoading(false);
      }
    };

    fetchUsuarios();
  }, []);

  if (loading) {
    return (
      <div className="usuarios-container">
        <h1 className="usuarios-title">Lista de Usuários</h1>
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Carregando usuários...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="usuarios-container">
        <h1 className="usuarios-title">Lista de Usuários</h1>
        <div className="error-message">
          <p>❌ Erro: {error}</p>
          <button 
            className="retry-button"
            onClick={() => window.location.reload()}
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="usuarios-container">
      <h1 className="usuarios-title">Lista de Usuários</h1>
      <p className="usuarios-description">
        Total de {usuarios.length} usuários encontrados
      </p>
      
      <div className="usuarios-list-container">
        <ul className="usuarios-list">
          {usuarios.map((usuario) => (
            <li key={usuario.name} className="usuario-item">
              <div className="usuario-info">
                <h3 className="usuario-name">{usuario.name}</h3>
              
                
              </div>
             
            </li>
          ))}
        </ul>
      </div>
      
      <div className="usuarios-footer">
        <p>Dados obtidos de JSONPlaceholder</p>
      </div>
    </div>
  );
};

export default ListaUsuarios;