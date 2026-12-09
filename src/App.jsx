import { useState } from "react";
import {
    IonApp, IonTabs, IonTab, IonTabBar, IonTabButton, IonIcon
} from "@ionic/react";
import { addCircleOutline, listOutline, statsChartOutline } from "ionicons/icons";
import ListaTarefas from "./pages/listaTarefa/listaTarefa";
import CriarTarefas from './pages/criarTarefas/criarTarefas';
import Resumo from "./pages/resumo/resumo";
import detalhesLivro from "./pages/detalhesLivro/detalheLivro";
import "./App.css";


export default function App() {
    const [indiceSelecionado, setIndiceSelecionado] = useState(null);

    const [tarefas, setTarefas] = useState(() => {
        return JSON.parse(localStorage.getItem("Tarefas") || "[]")
    });

    function cadastrarTarefas(novaTarefa) {
        const tarefaComStatus = {
            ...novaTarefa, concluida: false
        };
        const listaAtualizada = [...tarefas, tarefaComStatus]
        localStorage.setItem(
            "Tarefas", JSON.stringify(listaAtualizada)
        )
        setTarefas(listaAtualizada)
    }

    function alternarConclusao(indiceSelecionado) {
        const listaAtualizada = tarefas.map((tarefa, indice) => {
            if (indice === indiceSelecionado) {
                return { ...tarefa, concluida: !tarefa.concluida };
            }
            return tarefa;
        });

        localStorage.setItem(
            "Tarefas", JSON.stringify(listaAtualizada)
        );

        setTarefas(listaAtualizada);
    }

    const tarefaSelecionado = tarefas[indiceSelecionado];

   if (tarefaSelecionado) {
     return (
        <IonApp>
            <detalhesLivro
                tarefa={tarefaSelecionado}
                aoVoltar ={() => setIndiceSelecionado(null)}
            />
        </IonApp>
     )
   }

    return (

        <IonApp>
            <IonTabs>
                <IonTab tab="home">
                    <ListaTarefas
                        tarefas={tarefas}
                        aoAlternar={alternarConclusao}
                        aoAbrir={setIndiceSelecionado}
                    />
                </IonTab>

                <IonTab tab="adicionarTarefas">
                    <CriarTarefas aoCadastrar={cadastrarTarefas} />
                </IonTab>

                <IonTab tab="resumo">
                  <Resumo tarefas={tarefas}/>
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
                  
                  <IonTabButton>
                    <IonIcon icon={statsChartOutline}/>
                  </IonTabButton>

                </IonTabBar>

            </IonTabs>
        </IonApp>
    )
}
