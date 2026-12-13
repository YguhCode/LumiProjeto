import { IonHeader, IonTitle, IonToolbar } from "@ionic/react";
import logoLumi from "../../img/logoLumi.png";
import  "./cabecalho.css"

export default function Cabecalho({nomePagina}) {
    return(
        <IonHeader className="cabecalhoLumi">
            <IonToolbar className="toolBarLumi">
                <IonTitle className="tituloLumi">
                     <img src={logoLumi} className="logoLumi" alt="Logo LUMI"/>
                </IonTitle>
            </IonToolbar>
        </IonHeader>
    )
}