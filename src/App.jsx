import { useState, useEffect } from 'react'

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json'
}

const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [input, setInput] = useState("")
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")

  // GET: carrega as tarefas ao abrir a página
  useEffect(() => {
    fetch(`${URL}?order=createdAt`, { headers: HEADERS })
      .then(r => r.json())
      .then(dados => {
        if (dados.results) {
          setTarefas(dados.results)
        } else {
          console.log("Resposta do Back4App (GET):", dados)
          setErro(`Não foi possível carregar as tarefas: ${dados.error}`)
        }
      })
      .catch(() => setErro("Não foi possível carregar as tarefas."))
      .finally(() => setCarregando(false))
  }, [])

  // POST: salva a tarefa e coloca na lista
  async function adicionarTarefa() {
    const titulo = input.trim()
    if (!titulo) return

    try {
      setErro("")
      const resposta = await fetch(URL, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({ titulo })
      })
      const dados = await resposta.json()

      if (!dados.objectId) {
        console.log("Resposta do Back4App (POST):", resposta.status, dados)
        setErro(`Não foi possível salvar a tarefa: ${dados.error || resposta.status}`)
        return
      }

      setTarefas([...tarefas, { objectId: dados.objectId, titulo }])
      setInput("")
    } catch {
      setErro("Não foi possível salvar a tarefa.")
    }
  }

  // DELETE: apaga do Back4App e tira da lista
  async function excluirTarefa(objectId) {
    try {
      setErro("")
      const resposta = await fetch(`${URL}/${objectId}`, {
        method: 'DELETE',
        headers: HEADERS
      })

      if (!resposta.ok) {
        const dados = await resposta.json()
        console.log("Resposta do Back4App (DELETE):", resposta.status, dados)
        setErro(`Não foi possível excluir a tarefa: ${dados.error || resposta.status}`)
        return
      }

      setTarefas(tarefas.filter(t => t.objectId !== objectId))
    } catch {
      setErro("Não foi possível excluir a tarefa.")
    }
  }

  return (
    <div className="container">
      <h1>Minha Lista de Tarefas</h1>

      <div className="form">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && adicionarTarefa()}
          placeholder="Nova tarefa"
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      {erro && <p className="erro">{erro}</p>}

      {carregando ? (
        <p>Carregando...</p>
      ) : (
        <ul>
          {tarefas.map(tarefa => (
            <li key={tarefa.objectId}>
              <span>{tarefa.titulo}</span>
              <button className="remover" onClick={() => excluirTarefa(tarefa.objectId)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}

      {!carregando && tarefas.length === 0 && (
        <p className="vazio">Nenhuma tarefa ainda.</p>
      )}
    </div>
  )
}

export default App