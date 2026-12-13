
import { useState } from "react"
import { IonButton, IonContent, IonIcon } from "@ionic/react"
import { imageOutline } from "ionicons/icons"
import Cabecalho from "../../components/cabecalho"
import "./criarTarefas.css"

export default function CriarTarefa({ aoCadastrar }) {
    const [livro, setLivro] = useState({
        titulo: "",
        dataIncio: "",
        dataTermino: "",
        quantidadePag: "",
        autor: "",
        descricao: "",
        imagem: null
    });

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

    function SalvarTarefa() {
        aoCadastrar(livro);
        alert("Tarefa salva: " + livro.titulo);
    }

    return (
        <>
            <Cabecalho nomePagina="Criar Tarefa" />

            <IonContent>
                <h1 className="tituloCadastro">
                    Adicionar novo Livro:
                </h1>

                <div className="painel">

                    <div className="topoLivro">

                        <div className="inputsTarefa campoTitulo">
                            <label htmlFor="titulo">
                                Título do Livro:
                            </label>

                            <input
                                id="titulo"
                                type="text"
                                placeholder="Digite o título..."
                                value={livro.titulo}
                                onChange={e => setLivro(anterior => ({
                                    ...anterior,
                                    titulo: e.target.value
                                }))}
                            />
                        </div>

                        <label className="adicionarCapa">
                            <IonIcon icon={imageOutline} />
                            <span>Adicionar capa</span>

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
                            placeholder="Nome do autor"
                            value={livro.autor}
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
                            placeholder="Escreva um resumo sobre o livro..."
                            value={livro.descricao}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                descricao: e.target.value
                            }))}
                        />
                    </div>

                </div>

                <div className="dadosLivro">

                    <div className="inputsTarefa cartaoLaranja">
                        <label htmlFor="dataInicio">
                            Data de início:
                        </label>

                        <input
                            id="dataInicio"
                            type="text"
                            placeholder="01/12/2026"
                            value={livro.dataIncio}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                dataIncio: e.target.value
                            }))}
                        />
                    </div>

                    <div className="inputsTarefa cartaoLaranja">
                        <label htmlFor="dataTermino">
                            Data de término:
                        </label>

                        <input
                            id="dataTermino"
                            type="text"
                            placeholder="01/12/2026"
                            value={livro.dataTermino}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                dataTermino: e.target.value
                            }))}
                        />
                    </div>

                    <div className="inputsTarefa cartaoLaranja">
                        <label htmlFor="quantidadePag">
                            Páginas:
                        </label>

                        <input
                            id="quantidadePag"
                            type="number"
                            placeholder="Ex.: 96"
                            value={livro.quantidadePag}
                            onChange={e => setLivro(anterior => ({
                                ...anterior,
                                quantidadePag: e.target.value
                            }))}
                        />
                    </div>

                </div>

                <div className="botaoSalvar">
                    <IonButton color="dark" onClick={SalvarTarefa}>
                        Salvar Livro
                    </IonButton>
                </div>

            </IonContent>
        </>
    );
}