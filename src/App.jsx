import { useState } from "react";
import {IonApp, IonTabs, IonTab, IonTabBar, IonTabButton, IonIcon} from "@ionic/react";
import {addCircleOutline,listOutline,statsChartOutline} from "ionicons/icons";
import ListaTarefas from "./pages/listaTarefa/listaTarefa";
import CriarTarefas from "./pages/criarTarefas/criarTarefas";
import EditarLivro from "./pages/editarLivro/editarLivro";
import Resumo from "./pages/resumo/resumo";
import DetalhesLivro from "./pages/detalhesLivro/detalheLivro";

import "./App.css";

export default function App() {

    const [indiceSelecionado, setIndiceSelecionado] = useState(null);
    const [indiceEmEdicao, setIndiceEmEdicao] = useState(null);

    const [tarefas, setTarefas] = useState(() => {
        return JSON.parse(localStorage.getItem("Tarefas") || "[]");
    });

    function salvarLista(listaAtualizada) {
        localStorage.setItem("Tarefas", JSON.stringify(listaAtualizada));
        setTarefas(listaAtualizada);
    }

    function cadastrarTarefas(novaTarefa) {
        const tarefaComStatus = {
            ...novaTarefa,
            concluida: false
        };

        const listaAtualizada = [...tarefas, tarefaComStatus];

        salvarLista(listaAtualizada);
    }

    function alternarConclusao(indiceSelecionado) {
        const listaAtualizada = tarefas.map((tarefa, indice) => {
            if (indice === indiceSelecionado) {
                return {
                    ...tarefa,
                    concluida: !tarefa.concluida
                };
            }

            return tarefa;
        });

        salvarLista(listaAtualizada);
    }

    function atualizarLivro(livroEditado) {
        const listaAtualizada = tarefas.map((tarefa, indice) => {
            if (indice === indiceEmEdicao) {
                return livroEditado;
            }

            return tarefa;
        });

        salvarLista(listaAtualizada);
        setIndiceEmEdicao(null);

        alert("Livro atualizado com sucesso!");
    }

    function excluirLivro(indiceSelecionado) {
        const confirmar = window.confirm(
            "Tem certeza que deseja excluir este livro?"
        );
        if (!confirmar) return;
        const listaAtualizada = tarefas.filter(
            (tarefa, indice) => indice !== indiceSelecionado
        );
        salvarLista(listaAtualizada);
        alert("Livro excluído com sucesso!");
    }

    const tarefaSelecionado = tarefas[indiceSelecionado];

    if (indiceEmEdicao !== null) {
        return (
            <IonApp>
                <EditarLivro
                    tarefa={tarefas[indiceEmEdicao]}
                    aoSalvar={atualizarLivro}
                    aoVoltar={() => setIndiceEmEdicao(null)}
                />
            </IonApp>
        );
    }
    if (tarefaSelecionado) {
        return (
            <IonApp>
                <DetalhesLivro
                    tarefa={tarefaSelecionado}
                    aoVoltar={() => setIndiceSelecionado(null)}
                />
            </IonApp>
        );
    }
    return (
        <IonApp>
            <IonTabs>

                <IonTab tab="home">
                    <ListaTarefas
                        tarefas={tarefas}
                        aoAlternar={alternarConclusao}
                        aoAbrir={setIndiceSelecionado}
                        aoEditar={setIndiceEmEdicao}
                        aoExcluir={excluirLivro}
                    />
                </IonTab>

                <IonTab tab="adicionarTarefas">
                    <CriarTarefas aoCadastrar={cadastrarTarefas} />
                </IonTab>

                <IonTab tab="resumo">
                    <Resumo tarefas={tarefas} />
                </IonTab>

                <IonTabBar slot="bottom">

                    <IonTabButton tab="home">
                        <IonIcon icon={listOutline} />
                        Lista
                    </IonTabButton>

                    <IonTabButton tab="adicionarTarefas">
                        <IonIcon icon={addCircleOutline} />
                        Adicionar
                    </IonTabButton>

                    <IonTabButton tab="resumo">
                        <IonIcon icon={statsChartOutline} />
                        Resumo
                    </IonTabButton>

                </IonTabBar>

            </IonTabs>
        </IonApp>
    );
}
