
import { useState } from "react";
import { IonContent, IonItem, IonList } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./listaTarefa.css"

export default function ListaTarefas({
    tarefas,
    aoAlternar,
    aoAbrir,
    aoEditar,
    aoExcluir
}) {

    const [busca, setBusca] = useState("");

    const tarefasFiltradas = tarefas
        .map((tarefa, indice) => ({ tarefa, indice }))
        .filter(({ tarefa }) =>
            (tarefa.titulo || "").toLowerCase().includes(busca.toLowerCase())
        );

    return (
        <>
            <Cabecalho nomePagina="Minha Biblioteca" />

            <IonContent>

                <div className="biblioteca">

                    <div className="cabecalhoBiblioteca">
                        <h1>Minha biblioteca</h1>
                        <p>Você tem {tarefas.length} livros cadastrados</p>
                    </div>

                    <div className="pesquisaLivro">
                        <input
                            type="text"
                            placeholder="Pesquisar por títulos..."
                            value={busca}
                            onChange={e => setBusca(e.target.value)}
                        />
                    </div>

                    {tarefas.length === 0 && (
                        <p className="listaVazia">
                            Nenhum livro cadastrado. Use a aba Adicionar.
                        </p>
                    )}

                    {tarefas.length > 0 && tarefasFiltradas.length === 0 && (
                        <p className="listaVazia">
                            Nenhum livro encontrado.
                        </p>
                    )}

                    <IonList className="listaLivros">

                        {tarefasFiltradas.map(({ tarefa, indice }) => (
                            <IonItem key={indice} lines="none" className="livroItem">

                                <div className="livro">

                                    {tarefa.imagem ? (
                                        <img
                                            src={tarefa.imagem}
                                            alt={`Capa de ${tarefa.titulo}`}
                                            className="capaLivro"
                                        />
                                    ) : (
                                        <div className="capaVazia">
                                            Sem capa
                                        </div>
                                    )}

                                    <div className="infoLivro">

                                        <h2>
                                            <button
                                                type="button"
                                                className="abrirDetalhes"
                                                onClick={() => aoAbrir(indice)}
                                            >
                                                {tarefa.titulo || "Livro sem título"}
                                            </button>
                                        </h2>

                                        <p>{tarefa.autor || "Autor não informado"}</p>

                                        <div className="acoesLivro">

                                            <button
                                                type="button"
                                                onClick={() => aoEditar(indice)}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                type="button"
                                                className="botaoExcluir"
                                                onClick={() => aoExcluir(indice)}
                                            >
                                                Excluir
                                            </button>

                                        </div>

                                    </div>

                                    <label className="controleLeitura">
                                        <input
                                            type="checkbox"
                                            checked={!!tarefa.concluida}
                                            aria-label={`Marcar ${tarefa.titulo} como lido`}
                                            onChange={() => aoAlternar(indice)}
                                        />
                                        <span className="checkVisual"></span>
                                    </label>

                                </div>

                            </IonItem>
                        ))}

                    </IonList>

                </div>

            </IonContent>
        </>
    );
}
