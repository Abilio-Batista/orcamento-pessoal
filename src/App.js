import React, { useState } from 'react';
import Cadastro from './components/Cadastro';
import Consulta from './components/Consulta';

export default function App() {
  const [pagina, setPagina] = useState('cadastro');

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-5">
        <div className="container">
          <a className="navbar-brand" href="/">
            <img src="" width="50" height="35" alt="Orçamento pessoal" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${pagina === 'cadastro' ? 'active text-white' : 'text-light'}`}
                  onClick={() => setPagina('cadastro')}
                >
                  Cadastro
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${pagina === 'consulta' ? 'active text-white' : 'text-light'}`}
                  onClick={() => setPagina('consulta')}
                >
                  Consulta
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container">
        {pagina === 'cadastro' ? <Cadastro /> : <Consulta />}
      </div>
    </>
  );
}
