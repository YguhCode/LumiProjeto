import { IonContent, IonButton } from "@ionic/react"
import Cabecalho from "../../components/cabecalho"
import "./detalhesLivro.css"

export default function detalhesLivro({tarefa, aoVoltar}){
    const nomepagina = 'Detalhes livro'

    return(
        <>
            <Cabecalhoalho nomePagina={nomepagina}/>
            <IonContent>
               <section className="detalhesAula">
                <h1>{tarefa.titulo}</h1>
                <p><strong>Quando: </strong>{tarefa.quando}</p>
                <p>{tarefa.concluida ? "Livro concluido" : "Livro não lidos"}</p>
                <h2>Descrição</h2>
                <p className="descricaoCompleta">{tarefa.descricao}</p>
                <IonButton onClick={aoVoltar}> Voltar à lista</IonButton>
               </section> 
            </IonContent>

        
        </>
    )
}