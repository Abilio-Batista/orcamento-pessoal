import React, { useState } from 'react';
import Login from './components/Login';
import Cadastro from './components/Cadastro';
import Consulta from './components/Consulta';
import CadastroUsuario from './components/CadastroUser';


export default function App() {
  const [pagina, setPagina] = useState('login');
  const [logado, setLogado] = useState(false);

  function handleLoginSucesso() {
    setLogado(true);
    setPagina('cadastro');
  }

  function irParaCadastroUsuario() {
    setPagina('cadastroUsuario');
  }

  function handleCadastroUsuarioSucesso() {
    setPagina('login');
  }

  if (!logado) {
    if (pagina === 'login') {
      return (
        <div>
          <Login onLoginSucesso={handleLoginSucesso} />
          <div className="text-center mt-3 d-flex justify-content-center align-items-center ">
            <p className="mb-0">Ainda não possui conta? </p> 
            <button className="btn btn-link text-info p-0" onClick={irParaCadastroUsuario}>
              Faça o cadastro!
            </button>
          </div>
        </div>
      );
    } else if (pagina === 'cadastroUsuario') {
      return (
      <div>
          <CadastroUsuario onCadastroSucesso={handleCadastroUsuarioSucesso} />;
          <div className="text-center mt-3 d-flex justify-content-center align-items-center ">
            <p className="mb-0">Já sou cadastrado.</p>
            <button className="btn btn-link text-info p-0" onClick={handleCadastroUsuarioSucesso}>
              Quero fazer login!
            </button>
          </div>
        </div>)
      
    }
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-5">
        <div className="container">
          <a
            className="navbar-brand"
            href="/"
            aria-label="Orçamento pessoal"
            style={{ fontSize: '35px', color: 'white' }}
          >
            <i className="bi bi-piggy-bank-fill"></i>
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
                  className={`nav-link btn btn-link ${
                    pagina === 'cadastro' ? 'active text-white' : 'text-gray'
                  }`}
                  onClick={() => setPagina('cadastro')}
                >
                  Cadastro
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${
                    pagina === 'consulta' ? 'active text-white' : 'text-gray'
                  }`}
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
