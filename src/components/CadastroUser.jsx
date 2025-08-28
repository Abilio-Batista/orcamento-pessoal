import React, { use, useState } from 'react';
import { Eye, EyeOff, Mail } from "lucide-react";

export default function CadastroUsuario({ onCadastroSucesso }) {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [aceitouTermos, setAceitouTermos] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [typeTextInpt, setTypeTextInpt] = useState(false);

  const handleCadastro = (e) => {
    e.preventDefault();

    if (!nome || !senha || !confirmaSenha) {
      setErro('Preencha todos os campos.');
      setSucesso('');
      return;
    }

    if (!aceitouTermos){
      setErro('Concorde com os termos de uso');
      setSucesso('');
      return
    }

    if (senha !== confirmaSenha) {
      setErro('As senhas não conferem.');
      setSucesso('');
      return;
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    if (usuarios.find((u) => u.nome === nome)) {
      setErro('Nome de usuário já existe.');
      setSucesso('');
      return;
    }

    usuarios.push({ nome, senha });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    setErro('');
    setSucesso('Usuário cadastrado com sucesso!');

    setNome('');
    setSenha('');
    setConfirmaSenha('');
    setAceitouTermos('');

    // Opcional: avisar o App que cadastro rolou pra trocar tela
    if (onCadastroSucesso) {
      onCadastroSucesso();
    }
  };

  return (
    <>
        <img src="/images/logo.png" alt='logo1' style={{Width: 'alto', display: 'block', margin: '40px auto 20px' }}  />
        <div className="container mt-5 p-3 rounded-3 shadow-sm" style={{  backgroundColor:'#FEFDF9', maxWidth: '600px'}}>
            <div className="container mt-5" style={{ maxWidth: '500px' }}>
                <h2 className="mb-4 text-center">Cadastro de Usuário</h2>
                {erro && <div className="alert alert-danger">{erro}</div>}
                {sucesso && <div className="alert alert-success">{sucesso}</div>}
                <form onSubmit={handleCadastro}>
                    <div className="mb-3">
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
                    <div className="mb-3  ">
                        <label className="form-label">Senha</label>
                        <div className='input-group'>
                            <span className="input-group-text">
                              <i className="bi bi-file-lock"></i>
                            </span>
                        <input
                            type={typeTextInpt ? "text" : "password"}
                            className="form-control "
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
                    <div className="mb-3">
                        <label className="form-label">Confirme a Senha</label>
                        <div className='input-group'>
                            <span className="input-group-text">
                              <i className="bi bi-file-lock"></i>
                            </span>
                        <input
                            type={typeTextInpt ? "text" : "password"}
                            className="form-control"
                            value={confirmaSenha}
                            onChange={(e) => setConfirmaSenha(e.target.value)}
                            placeholder="Confirme sua senha"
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
                    <div className="mb-2 mt-4 form-check">
                      <input 
                        type="checkbox" 
                        className="form-check-input" 
                        id="exampleCheck1"
                        checked={aceitouTermos}
                        onChange={(e) => setAceitouTermos(e.target.checked)}
                        />
                      <label class="form-check-label" for="exampleCheck1">Li e concordo com os <a href="#" style={{color:'inherit'}}>termos de uso</a></label>
                    </div>
                    <button type="submit" className="btn btn-success w-100 mb-4 mt-3">
                    Cadastrar
                    </button>
                </form>
            </div>
        </div>
    </>
  );
}
