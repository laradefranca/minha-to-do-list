import Parse from "./back4app";

async function testarConexao() {
  try {
    console.log("Parse inicializado:", Parse.applicationId);

    const Tarefa = Parse.Object.extend("Tarefa");

    const tarefa = new Tarefa();

    tarefa.set("titulo", "Teste de conexão com Back4App");

    const resultado = await tarefa.save();

    console.log("Conexão realizada com sucesso!");
    console.log("Tarefa criada:", resultado.id);

  } catch (erro) {
    console.error("Erro ao conectar:", erro);
  }
}

testarConexao();