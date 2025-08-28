import React, { useState } from 'react';

const tipos = {
  '1': 'Alimentação',
  '2': 'Educação',
  '3': 'Lazer',
  '4': 'Saúde',
  '5': 'Transporte'
};

function validarDespesa(despesa) {
  return Object.values(despesa).every(v => v !== '' && v !== null && v !== undefined);
}

export default function Cadastro() {
  const [despesa, setDespesa] = useState({
    ano: '',
    mes: '',
    dia: '',
    tipo: '',
    descricao: '',
    valor: ''
  });

  const [modal, setModal] = useState({ show: false, titulo: '', mensagem: '', tipo: 'success' });

  function handleChange(e) {
    const { id, value } = e.target;
    setDespesa(prev => ({ ...prev, [id]: value }));
  }

  function salvarDespesa() {
    if (!validarDespesa(despesa)) {
      setModal({
        show: true,
        titulo: 'Erro na inclusão do registro',
        mensagem: 'Verifique se todos os campos foram preenchidos corretamente!',
        tipo: 'danger'
      });
      return;
    }

    let id = localStorage.getItem('id');
    id = id ? parseInt(id) + 1 : 1;
    localStorage.setItem(id, JSON.stringify(despesa));
    localStorage.setItem('id', id.toString());

    setModal({
      show: true,
      titulo: 'Registro inserido com sucesso',
      mensagem: 'Despesa cadastrada com sucesso!',
      tipo: 'success'
    });

    setDespesa({
      ano: '',
      mes: '',
      dia: '',
      tipo: '',
      descricao: '',
      valor: ''
    });
  }

  function fecharModal() {
    setModal({ ...modal, show: false });
  }

  return (
    <>
      <h1 className="display-4 mb-4">Registro de nova despesa</h1>
      <div className="row mb-3">
        <div className="col-md-2">
          <select id="ano" className="form-control" value={despesa.ano} onChange={handleChange}>
            <option value="">Ano</option>
            {Array.from({ length: 30 }, (_, i) => {
              const ano = new Date().getFullYear() - i;
              return (
                <option key={ano} value={ano}>
                  {ano}
                </option>
              );
            })}
          </select>
        </div>
        <div className="col-md-2">
          <select id="mes" className="form-control" value={despesa.mes} onChange={handleChange}>
            <option value="">Mês</option>
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(0, i).toLocaleString('pt-BR', { month: 'long' })}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <input
            type="number"
            id="dia"
            className="form-control"
            placeholder="Dia"
            value={despesa.dia}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6">
          <select id="tipo" className="form-control" value={despesa.tipo} onChange={handleChange}>
            <option value="">Tipo</option>
            {Object.entries(tipos).map(([key, val]) => (
              <option key={key} value={key}>
                {val}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-8">
          <input
            type="text"
            id="descricao"
            className="form-control"
            placeholder="Descrição"
            value={despesa.descricao}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2">
          <input
            type="text"
            id="valor"
            className="form-control"
            placeholder="Valor"
            value={despesa.valor}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2 d-flex justify-content-end">
          <button className="btn btn-primary" onClick={salvarDespesa}>
            <i className="fas fa-plus"></i> 
          </button>
        </div>
      </div>

      {/* Modal */}
      {modal.show && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog">
            <div className={`modal-content`}>
              <div className={`modal-header text-${modal.tipo}`}>
                <h5 className="modal-title">{modal.titulo}</h5>
                <button type="button" className="btn-close" onClick={fecharModal}></button>
              </div>
              <div className="modal-body">{modal.mensagem}</div>
              <div className="modal-footer">
                <button type="button" className={`btn btn-${modal.tipo}`} onClick={fecharModal}>
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
