import './App.css';
import { useState } from 'react';
import { tecnologias } from './dados.js';
function App() {

  const [inputNome, setInputNome] = useState('');
  const [inputValor, setInputValor] = useState('');
  const [inputImagem, setInputImagem] = useState('');
  const [items, setItems] = useState(tecnologias)
  const[editandoId, setEditandoId]= useState(null)

  function cadastrar(){
    if(!inputNome.trim())return
    const novoItem= {
      id: Date.now(),
      nome: inputNome.trim(),
      valor: Number(inputValor) || 0,
      imagem: inputImagem.trim(),
    }
    console.log(novoItem)
    setItems([...items, novoItem])
    setInputImagem('')
    setInputNome('')
    setInputValor('')
  }

  function iniciarEdicao(tecnologia){
    setEditandoId(tecnologia.id)
    setInputNome(tecnologia.nome)
    setInputValor(tecnologia.valor)
    setInputImagem(tecnologia.imagem)
  }

  const [busca, setBusca] = useState('');
  const filtrados = items.filter( tecnologia=> {
    return tecnologia.nome.toLowerCase().includes(busca.toLowerCase())
  })

  function apagar(id) {
    const novaLIsta = items.filter((tecnologia)=> {
      return tecnologia.id != id
    })
   setItems(novaLIsta)
  }

  return (
    <div className="container">
      <h1>Tecnologias</h1>
      <input type="text" placeholder="Filtrar por nome. . ." value={busca} onChange={(event) => { setBusca(event.target.value) }} />
      <div className="form">
        <h2>Cadastrar Tecnologias</h2>
        <input type="text" placeholder="Nome da Tecnologia" value={inputNome} onChange={(event) => { setInputNome(event.target.value) }}/>
        <input type="number" placeholder="Valor R$" value={inputValor} onChange={(event) => { setInputValor(event.target.value) }}/>
        <input type="text" placeholder="Imagem" value={inputImagem} onChange={(event) => { setInputImagem(event.target.value) }}/>
        {editandoId?
          (<div className="form-botoes">
            <button className="btn-cancelar" onClick={}>Cancelar</button>
            <button className="btn-Salvar" onClick={}>Editar</button>
          </div>)
          ( <button onClick={cadastrar}>Cadastrar</button>)
        }
      </div>
      <ul className="lista">
        {filtrados.map((tecnologia) => (
          <li key={tecnologia.id} className="item">
            <img src={tecnologia.imagem} alt={tecnologia.nome} className="item-img"/>
            <div className="item-info">
              <strong>{tecnologia.nome}</strong>
              <span>R$ {tecnologia.valor},00</span>
            </div>
            <div className="acoes">
                <button className="btn-apagar" onClick={()=> {apagar(tecnologia.id)}}>
                  Apagar
                </button>
                <button className="btn-editar" onClick={()=> {iniciarEdicao(tecnologia)}}>
                  Editar
                </button>
              </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
