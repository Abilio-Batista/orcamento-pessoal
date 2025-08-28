import React, { useState } from 'react'
import { Eye, EyeOff, Mail } from "lucide-react";

export default function Login({ onLoginSucesso }) {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [typeTextInpt, setTypeTextInpt] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (nome.trim() === '' || senha.trim() === '') {
      setErro('Preencha todos os campos.');
      return;
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const usuarioValido = usuarios.find(u => u.nome === nome && u.senha === senha);

    if (usuarioValido) {
      setErro('');
      onLoginSucesso();
    } else {
      setErro('Nome ou senha incorretos.');
    }
  };

  

  return (
    <>
      <a href='#'><img src="/images/logo.png" alt='logo1' style={{Width: 'alto', display: 'block', margin: '45px auto 0px' }}  /></a>
      <div className="container mt-5 p-4 rounded-3 shadow-sm" style={{  backgroundColor:'#FEFDF9', maxWidth: '550px'}}>
        <div className="container mt-3" style={{ maxWidth: '600px' }}>
          <h2 className="mb-5 text-center position-relative title-underline ">Acesse sua conta</h2>
          {/* {onLoginSucesso && <div className="alert alert-success">{onLoginSucesso}</div>} */}
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="form-label">Nome</label>
              <div className='input-group'>
                <span className="input-group-text">
                  <i className="bi bi-person"></i>
                </span>
              <input
                type="text"
                className="form-control"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Digite seu nome"
              />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label">Senha</label>
              <div className='input-group'>
                <span className="input-group-text">
                  <i className="bi bi-file-lock"></i>
                </span>
              <input
                type={typeTextInpt ? "text" : "password"}
                className="form-control"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite sua senha"
              />
              <button 
                type='button'
                onClick={() => setTypeTextInpt(!typeTextInpt)}
                tabIndex={-1}
                aria-label={typeTextInpt ? 'Esconder senha' : 'Mostrar senha'}
                className='btn btn-outline-secondary'
                > 
                  {typeTextInpt ? (
                      <Eye size={18}/>
                  ) : (
                      <EyeOff size={18} />
                  )}
              </button>
              </div>
            </div>

            {erro && <div className="alert alert-danger">{erro}</div>}

            <button type="submit" className="btn btn-success w-100 mb-4 mt-3">
              Entrar
            </button>
          </form>
        </div>
      </div>
    </>
  );
}   
