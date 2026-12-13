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
                <h1>Suas Livros</h1>
                <p>Os números acompanham os registros da bibliot</p>
                        <dl>
                        <div>
                            <dt>Total de livros</dt>
                            <dd>{total}</dd>
                        </div>

                        <div>
                            <dt>Concluídos</dt>
                            <dd>{concluidas}</dd>
                        </div>

                        <div>
                            <dt>Pendentes</dt>
                            <dd>{pendentes}</dd>
                        </div>
                    </dl>
            </div>
        </IonContent>
    </>
   ) 
}

