import React, { useState, useEffect } from 'react';

const tipos = {
  '1': 'Alimentação',
  '2': 'Educação',
  '3': 'Lazer',
  '4': 'Saúde',
  '5': 'Transporte'
};

export default function Consulta() {
  const [despesas, setDespesas] = useState([]);
  const [filtro, setFiltro] = useState({
    ano: '',
    mes: '',
    dia: '',
    tipo: '',
    descricao: '',
    valor: ''
  });
  const [modalEditar, setModalEditar] = useState({ show: false, despesa: null });
  const [editDespesa, setEditDespesa] = useState(null);

  useEffect(() => {
    carregarDespesas();
  }, []);

  function carregarDespesas() {
    let id = localStorage.getItem('id');
    if (!id) {
      setDespesas([]);
      return;
    }

    let despesasArray = [];
    for (let i = 1; i <= id; i++) {
      const item = localStorage.getItem(i);
      if (item) {
        let despesa = JSON.parse(item);
        despesa.id = i;
        despesasArray.push(despesa);
      }
    }
    setDespesas(despesasArray);
  }

  function handleFiltroChange(e) {
    const { id, value } = e.target;
    setFiltro(prev => ({ ...prev, [id]: value }));
  }

  function aplicarFiltro() {
    let despesasFiltradas = despesas;

    if (filtro.ano) {
      despesasFiltradas = despesasFiltradas.filter(d => d.ano === filtro.ano);
    }
    if (filtro.mes) {
      despesasFiltradas = despesasFiltradas.filter(d => d.mes === filtro.mes);
    }
    if (filtro.dia) {
      despesasFiltradas = despesasFiltradas.filter(d => d.dia === filtro.dia);
    }
    if (filtro.tipo) {
      despesasFiltradas = despesasFiltradas.filter(d => d.tipo === filtro.tipo);
    }
    if (filtro.descricao) {
      despesasFiltradas = despesasFiltradas.filter(d => d.descricao.toLowerCase().includes(filtro.descricao.toLowerCase()));
    }
    if (filtro.valor) {
      despesasFiltradas = despesasFiltradas.filter(d => d.valor === filtro.valor);
    }

    setDespesas(despesasFiltradas);
  }

  function limparFiltro() {
    setFiltro({
      ano: '',
      mes: '',
      dia: '',
      tipo: '',
      descricao: '',
      valor: ''
    });
    carregarDespesas();
  }

  function abrirModalEditar(despesa) {
    setEditDespesa({ ...despesa });
    setModalEditar({ show: true, despesa });
  }

  function fecharModalEditar() {
    setModalEditar({ show: false, despesa: null });
    setEditDespesa(null);
  }

  function handleEditarChange(e) {
    const { id, value } = e.target;
    setEditDespesa(prev => ({ ...prev, [id]: value }));
  }

  function salvarEdicao() {
    if (!editDespesa) return;

    // Validar todos os campos
    for (let key of ['ano', 'mes', 'dia', 'tipo', 'descricao', 'valor']) {
      if (!editDespesa[key]) {
        alert('Todos os campos devem ser preenchidos!');
        return;
      }
    }

    localStorage.setItem(editDespesa.id, JSON.stringify(editDespesa));
    fecharModalEditar();
    carregarDespesas();
  }

  function removerDespesa(id) {
    localStorage.removeItem(id);
    carregarDespesas();
  }

  const total = despesas.reduce((acc, d) => acc + parseFloat(d.valor || 0), 0);

  return (
    <>
      <h1 className="display-4 mb-4">Consulta de despesas</h1>

      <div className="row mb-3">
        <div className="col-md-2">
          <select id="ano" className="form-control" value={filtro.ano} onChange={handleFiltroChange}>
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
          <select id="mes" className="form-control" value={filtro.mes} onChange={handleFiltroChange}>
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
            value={filtro.dia}
            onChange={handleFiltroChange}
          />
        </div>

        <div className="col-md-6">
          <select id="tipo" className="form-control" value={filtro.tipo} onChange={handleFiltroChange}>
            <option value="">Tipo</option>
            {Object.entries(tipos).map(([key, val]) => (
              <option key={key} value={key}>
                {val}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-md-8">
          <input
            type="text"
            id="descricao"
            className="form-control"
            placeholder="Descrição"
            value={filtro.descricao}
            onChange={handleFiltroChange}
          />
        </div>

        <div className="col-md-2">
          <input
            type="text"
            id="valor"
            className="form-control"
            placeholder="Valor"
            value={filtro.valor}
            onChange={handleFiltroChange}
          />
        </div>

        <div className="col-md-2 d-flex justify-content-end">
          <button className="btn btn-primary me-2" onClick={aplicarFiltro}>
            <i className="fas fa-search"></i>
          </button>
          <button className="btn btn-secondary" onClick={limparFiltro}>
            Limpar
          </button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Data</th>
            <th>Tipo</th>
            <th>Descrição</th>
            <th>Valor</th>
            <th></th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {despesas.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">
                Nenhuma despesa encontrada.
              </td>
            </tr>
          ) : (
            despesas.map(d => (
              <tr key={d.id}>
                <td>
                  {d.dia}/{d.mes}/{d.ano}
                </td>
                <td>{tipos[d.tipo]}</td>
                <td>{d.descricao}</td>
                <td>
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(parseFloat(d.valor))}
                  </td>
                <td>
                  <button className="btn btn-warning" onClick={() => abrirModalEditar(d)}>
                    <i className="bi bi-pencil-square"></i>
                  </button>
                </td>
                <td>
                  <button className="btn btn-danger" onClick={() => removerDespesa(d.id)}>
                    <i className="fas fa-times"></i>
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h4>
        Total:{' '}
        {new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        }).format(total)}
      </h4>


      {/* Modal Edição */}
      {modalEditar.show && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header text-primary">
                <h5 className="modal-title">Editar Despesa</h5>
                <button type="button" className="btn-close" onClick={fecharModalEditar}></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-2">
                    <label htmlFor="anoEditar" className="form-label">
                      Ano
                    </label>
                    <input
                      type="number"
                      id="ano"
                      className="form-control"
                      value={editDespesa?.ano || ''}
                      onChange={handleEditarChange}
                      placeholder="Digite o ano"
                    />
                  </div>
                  <div className="mb-2">
                    <label htmlFor="mesEditar" className="form-label">
                      Mês
                    </label>
                    <input
                      type="number"
                      id="mes"
                      className="form-control"
                      value={editDespesa?.mes || ''}
                      onChange={handleEditarChange}
                      placeholder="Digite o mês"
                    />
                  </div>
                  <div className="mb-2">
                    <label htmlFor="diaEditar" className="form-label">
                      Dia
                    </label>
                    <input
                      type="number"
                      id="dia"
                      className="form-control"
                      value={editDespesa?.dia || ''}
                      onChange={handleEditarChange}
                      placeholder="Digite o dia"
                    />
                  </div>
                  <div className="mb-2">
                    <label htmlFor="tipoEditar" className="form-label">
                      Tipo
                    </label>
                    <input
                      type="text"
                      id="tipo"
                      className="form-control"
                      value={editDespesa?.tipo || ''}
                      onChange={handleEditarChange}
                      placeholder="Digite o tipo"
                    />
                  </div>
                  <div className="mb-2">
                    <label htmlFor="descricaoEditar" className="form-label">
                      Descrição
                    </label>
                    <input
                      type="text"
                      id="descricao"
                      className="form-control"
                      value={editDespesa?.descricao || ''}
                      onChange={handleEditarChange}
                      placeholder="Digite a descrição"
                    />
                  </div>
                  <div className="mb-2">
                    <label htmlFor="valorEditar" className="form-label">
                      Valor
                    </label>
                    <input
                      type="number"
                      id="valor"
                      className="form-control"
                      value={editDespesa?.valor || ''}
                      onChange={handleEditarChange}
                      placeholder="Digite o valor"
                    />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={fecharModalEditar}>
                  Cancelar
                </button>
                <button className="btn btn-primary" onClick={salvarEdicao}>
                  Salvar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
