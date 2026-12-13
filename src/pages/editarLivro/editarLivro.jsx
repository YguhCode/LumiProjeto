import { useState } from "react";
import { IonButton, IonContent, IonIcon } from "@ionic/react";
import { imageOutline } from "ionicons/icons";
import Cabecalho from "../../components/cabecalho";
import "../criarTarefas/criarTarefas.css";

export default function EditarLivro({ tarefa, aoSalvar, aoVoltar }) {

    const [livro, setLivro] = useState({ ...tarefa });

    function handleImage(e) {
        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onloadend = () => {
            setLivro(anterior => ({
                ...anterior,
                imagem: reader.result
            }));
        };

        reader.readAsDataURL(file);
    }

    function SalvarAlteracoes() {
        aoSalvar(livro);
    }

    return (
        <>
            <Cabecalho nomePagina="Editar Livro" />

            <IonContent>
                <h1 className="tituloCadastro">
                    Editar Livro:
                </h1>

                <div className="painel">

                    <div className="topoLivro">

                        <div className="inputsTarefa campoTitulo">
                            <label htmlFor="titulo">Título do Livro:</label>

                            <input
                                id="titulo"
                                type="text"
                                value={livro.titulo || ""}
                                onChange={e => setLivro(anterior => ({
                                    ...anterior,
                                    titulo: e.target.value
                                }))}
                            />
                        </div>

                        <label className="adicionarCapa">
                            {livro.imagem ? (
                                <img
                                    src={livro.imagem}
                                    alt="Capa do livro"
                                    className="capaLivro"
                                />
                            ) : (
                                <>
                                    <IonIcon icon={imageOutline} />
                                    <span>Trocar capa</span>
                                </>
                            )}

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImage}
                            />
                        </label>

                    </div>

                    <div className="inputsTarefa campoAutor">
                        <label htmlFor="autor">Autor:</label>

                        <input
                            id="autor"
                            type="text"
                            value={livro.autor || ""}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                autor: e.target.value
                            }))}
                        />
                    </div>

                    <div className="inputsTarefa campoDescricao">
                        <label htmlFor="descricao">Descrição:</label>

                        <textarea
                            id="descricao"
                            value={livro.descricao || ""}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                descricao: e.target.value
                            }))}
                        />
                    </div>

                </div>

                <div className="dadosLivro">

                    <div className="inputsTarefa cartaoLaranja">
                        <label htmlFor="dataInicio">Data de início:</label>

                        <input
                            id="dataInicio"
                            type="text"
                            value={livro.dataIncio || ""}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                dataIncio: e.target.value
                            }))}
                        />
                    </div>

                    <div className="inputsTarefa cartaoLaranja">
                        <label htmlFor="dataTermino">Data de término:</label>

                        <input
                            id="dataTermino"
                            type="text"
                            value={livro.dataTermino || ""}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                dataTermino: e.target.value
                            }))}
                        />
                    </div>

                    <div className="inputsTarefa cartaoLaranja">
                        <label htmlFor="quantidadePag">Páginas:</label>

                        <input
                            id="quantidadePag"
                            type="number"
                            value={livro.quantidadePag ?? ""}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                quantidadePag: e.target.value
                            }))}
                        />
                    </div>

                </div>

                <div className="botaoSalvar">
                    <IonButton color="dark" onClick={SalvarAlteracoes}>
                        Salvar Alterações
                    </IonButton>

                    <IonButton color="medium" onClick={aoVoltar}>
                        Voltar
                    </IonButton>
                </div>

            </IonContent>
        </>
    );
}
