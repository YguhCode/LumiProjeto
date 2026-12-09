
import { useState } from "react"
import { IonButton, IonContent } from "@ionic/react"
import Cabecalho from "../../components/cabecalho"
import "./criarTarefas.css"

export default function CriarTarefa({ aoCadastrar }) {
  const [livro, setLivro] = useState({
    titulo: "",
    dataIncio: "",
    dataTermino: "",
    quantidadePag: null,
    autor: "",
    descricao: "",
    imagem: null

  });

  function handleImage(e){
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader()
    reader.onloadend  = () => {
      setLivro(anterior => ({
        ...anterior, 
        imagem: reader.result
      }))
    }
    reader.readAsDataURL(file);
  }

  function SalvarTarefa() {
    aoCadastrar(livro);
    alert("Tarefa salva: " + livro.titulo);
  }

  return (
    <>
      <Cabecalho nomePagina="Criar Tarefa" />
      <IonContent>
        <div className="tarefas">
          <h1>Cadastrar novo Livro:</h1>
          <div className="inputsTarefa">
            <label htmlFor="titulo">Título:</label>
            <input
              id="titulo"
              type="text"
              placeholder="Ex.: Aula de programação"
              value={livro.titulo}
              onChange={e => setLivro(anterior => ({
                ...anterior,
                titulo: e.target.value
              }))}
            />
          </div>
          <div className="inputsTarefa">
            <label htmlFor="quando">Data Inicio:</label>
            <input
              id="quando"
              type="text"
              placeholder="Ex.: 01/12/2026"
              value={livro.dataIncio}
              onChange={e => setLivro(anterior => ({
                ...anterior,
                dataIncio: e.target.value
              }))}
            />
          </div>

          <div className="inputsTarefa">
            <label htmlFor="quando">Data Termino:</label>
            <input
              id="quando"
              type="text"
              placeholder="Ex.: 01/12/2026"
              value={livro.dataTermino}
              onChange={e => setLivro(anterior => ({
                ...anterior,
                dataTermino: e.target.value
              }))}
            />
          </div>

          <div className="inputsTarefa">
            <label htmlFor="quando">Quantidade Pagina:</label>
            <input
              id="quando"
              type="text"
              placeholder="Ex.: 01/12/2026"
              value={livro.quantidadePag}
              onChange={e => setLivro(anterior => ({
                ...anterior,
                quantidadePag: e.target.value
              }))}
            />
          </div>


          <div className="inputsTarefa">
            <label htmlFor="descricao">Descrição:</label>
            <textarea
              id="descricao"
              placeholder="Detalhes da aula"
              value={livro.descricao}
              onChange={e => setLivro(anterior => ({
                ...anterior,
                descricao: e.target.value
              }))}
            />
          </div>

          <div className="inputsTarefa">
            <label htmlFor="descricao">Imagem:</label>
            
            <input  type="file"
                    onChange={handleImage}
              />
          </div>


          <IonButton color="dark" onClick={SalvarTarefa}>
            Salvar Tarefa
          </IonButton>
        </div>
      </IonContent>
    </>
  );
}