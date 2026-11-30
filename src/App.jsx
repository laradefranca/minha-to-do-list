import { useState, useEffect } from 'react'
import Parse from './back4app'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [input, setInput] = useState("")
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")

  // Carrega as tarefas salvas ao abrir a página
  useEffect(() => {
    carregarTarefas()
  }, [])

  async function carregarTarefas() {
    try {
      setErro("")
      const query = new Parse.Query("Tarefa")
      query.ascending("createdAt")
      const resultados = await query.find()
      setTarefas(resultados)
    } catch (e) {
      console.error("Erro ao carregar tarefas:", e)
      setErro("Não foi possível carregar as tarefas.")
    } finally {
      setCarregando(false)
    }
  }

  async function adicionarTarefa() {
    const titulo = input.trim()
    if (!titulo) return

    try {
      setErro("")
      const Tarefa = Parse.Object.extend("Tarefa")
      const tarefa = new Tarefa()
      tarefa.set("titulo", titulo)
      tarefa.set("concluida", false)

      const salva = await tarefa.save()
      setTarefas([...tarefas, salva])
      setInput("")
    } catch (e) {
      console.error("Erro ao adicionar tarefa:", e)
      setErro("Não foi possível salvar a tarefa.")
    }
  }

  async function alternarConcluida(tarefa) {
    try {
      setErro("")
      tarefa.set("concluida", !tarefa.get("concluida"))
      const atualizada = await tarefa.save()
      setTarefas(tarefas.map(t => (t.id === atualizada.id ? atualizada : t)))
    } catch (e) {
      console.error("Erro ao atualizar tarefa:", e)
      setErro("Não foi possível atualizar a tarefa.")
    }
  }

  async function removerTarefa(tarefa) {
    try {
      setErro("")
      await tarefa.destroy()
      setTarefas(tarefas.filter(t => t.id !== tarefa.id))
    } catch (e) {
      console.error("Erro ao remover tarefa:", e)
      setErro("Não foi possível remover a tarefa.")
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
            <li key={tarefa.id}>
              <span
                className={tarefa.get("concluida") ? "concluida" : ""}
                onClick={() => alternarConcluida(tarefa)}
              >
                {tarefa.get("titulo")}
              </span>
              <button className="remover" onClick={() => removerTarefa(tarefa)}>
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