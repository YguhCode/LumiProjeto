import { IonContent } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./resumo.css"


export default function Resumo({ tarefas }) {
    const total = tarefas.lenght;
    const concluidas = tarefas.filter(
        tarefas => tarefas.concluida
    ).lenght;
    const pendentes = total - concluidas

   return (
    <>
        <Cabecalho nomePagina="Resumo" />
        <IonContent>
            <div className="resumoAula">
                <h1>Suas aulas</h1>
                <p>Os números acompanham os registros da lista</p>
                <dl>
                    <div><dl>Total de aulas</dl></div><div><dl>{total}</dl></div>
                    <div><dl>Concluidas</dl></div><div><dl>{concluidas}</dl></div>
                    <div><dl>Pendentes</dl></div><div><dl>{pendentes}</dl></div>
                </dl>
            </div>
        </IonContent>
    </>
   ) 
}

