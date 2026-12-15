import { IonContent } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./resumo.css"


export default function Resumo({ tarefas }) {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    );

    const pendentes = total - concluidas.length;

    return (
        <>
            <Cabecalho nomePagina="Resumo" />

            <IonContent>

                <div className="resumoAula">
                    <h1>Seus Livros</h1>
                    <p>Acompanhe suas leituras concluídas.</p>

                    <dl>
                        <div>
                            <dt>Total de livros</dt>
                            <dd>{total}</dd>
                        </div>

                        <div>
                            <dt>Concluídos</dt>
                            <dd>{concluidas.length}</dd>
                        </div>

                        <div>
                            <dt>Pendentes</dt>
                            <dd>{pendentes}</dd>
                        </div>
                    </dl>
                </div>

                <div className="livrosConcluidos">
                    <h2>Livros concluídos</h2>

                    {concluidas.length === 0 ? (
                        <p className="listaVazia">
                            Você ainda não concluiu nenhum livro.
                        </p>
                    ) : (
                        concluidas.map((tarefa, indice) => (
                            <div className="livroResumo" key={indice}>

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
                                    <h3>{tarefa.titulo}</h3>

                                    <p>{tarefa.autor || "Autor não informado"}</p>

                                    <div className="descricaoLivro">
                                        <strong>Descrição:</strong>
                                        <p>
                                            {tarefa.descricao ||
                                                "Nenhuma descrição cadastrada."}
                                        </p>
                                    </div>

                                    <span className="statusConcluido">
                                        ✓ Livro concluído
                                    </span>
                                </div>

                            </div>
                        ))
                    )}
                </div>

            </IonContent>
        </>
    );
}