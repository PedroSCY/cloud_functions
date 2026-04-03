import { useEffect, useState } from "react";
import Formulario from "../template/FormularioBasico";
import Select from "react-select";
import { criarAvaliacao, pegarFilmes } from "@/firebase/firestore";

export default function () {
    const [filmes, setFilmes] = useState<any>([]);
    const [filme, setFilme] = useState<any>();
    const [comentario, setComentario] = useState<any>();
    const [estrelas, setEstrelas] = useState<any>();

    useEffect(() => {
        (async ()=>{
            const filmesObtidos = await pegarFilmes();
            setFilmes(filmesObtidos)
        })()
    }, [])

    const InputFilmes = () => {
        const lista = filmes?.map((filme: any) => {
            return { value: filme.id, label: filme.titulo };
        });
        return (
            <div className="w-full my-2">
                <label className="block text-sm font-medium leading-6 text-gray-900">Filme:</label>
                <Select
                    options={lista}
                    value={filme}
                    onChange={(f: any) => {
                        setFilme(f);
                    }}
                />
            </div>
        );
    };

    const inputs = [
        {
            tipo: "text",
            valor: comentario,
            setValor: setComentario,
            label: "Comentário:",
        },
        {
            tipo: "number",
            valor: estrelas,
            setValor: setEstrelas,
            label: "Estrelas:",
        },
    ];

    return (
        <Formulario
            inputs={inputs}
            titulo="Avaliar Filme"
            textoBotao="Avaliar"
            textoSucesso="Avaliação feita"
            InputExtra={InputFilmes}
            onClick={async () => {
                await criarAvaliacao(filme.value, filme.label, comentario, +estrelas)
                setComentario("");
                setEstrelas(0);
                setFilme(undefined);
            }}
        ></Formulario>
    );
}
