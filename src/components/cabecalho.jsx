import { IonHeader, IonTitle, IonToolbar } from "@ionic/react";

export default function Cabecalho({nomePagina}) {
    return(
        <IonHeader>
            <IonToolbar color="dark">
                <IonTitle>{nomePagina}</IonTitle>
            </IonToolbar>
        </IonHeader>
    )
}